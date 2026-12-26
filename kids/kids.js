"use strict";
(function(){
const KD_CSS = ":host{all:initial;display:block;height:100%}\n/* Kids styles (notes/kids/SPEC-KIDS.md 2.11, 7.1, 7.3, 8.6), inside the shadow root. The build puts\n   :host{all:initial;display:block;height:100%} first, so no app property is inherited; Kids uses only its own --k-\n   custom properties. First cut (B-K1): the root column, the screen box, buttons, Hebrew text. Each screen step adds\n   its own rules. */\n.kd{--k-space:#14123a;--k-panel:#24205e;--k-text:#ffffff;--k-soft:#cfd3ff;--k-teal:#2ec4b6;--k-pink:#ff6fb5;\n  --k-yellow:#ffd166;--k-green:#7bd389;--k-purple:#9b5de5;--k-tile:#ffffff;\n  --k-latin:Fredoka,\"Rubik\",system-ui,sans-serif;--k-he:\"Frank Ruhl Libre\",\"Times New Roman\",serif;\n  position:relative;box-sizing:border-box;height:100%;display:flex;flex-direction:column;overflow:hidden;\n  background:var(--k-space);color:var(--k-text);font-family:var(--k-latin);font-size:18px;line-height:1.3;\n  -webkit-text-size-adjust:100%;text-size-adjust:100%}\n.kd *,.kd *::before,.kd *::after{box-sizing:border-box}\n.kd-scr{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column}\n.kd p,.kd h2{margin:0}\n.kd canvas{display:block}\n.kd button{font:inherit;color:var(--k-text);background:var(--k-panel);border:0;margin:0;min-width:44px;min-height:44px;\n  padding:8px 14px;border-radius:16px;cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none;\n  -webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}\n.kd button.kd-main{background:var(--k-yellow);color:var(--k-space);font-weight:700}\n.kd button:disabled{cursor:default}\n.kd button:focus-visible{outline:3px solid var(--k-yellow);outline-offset:2px}\n.kd .kd-he{font-family:var(--k-he);font-weight:700;direction:rtl;unicode-bidi:isolate}\n/* B-K2: the shared pieces (20-ui.js UI.*). Tap targets 7.3: every button >= 44 x 44, main actions 64 tall, pictures\n   >= 96; reduced motion (2.11's table) at the end. */\n.kd-top{flex:0 0 64px;height:64px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 10px}\n.kd-top-l,.kd-top-r{flex:1 1 0;display:flex;align-items:center;gap:8px;min-width:0}\n.kd-top-r{justify-content:flex-end}\n.kd-top-m{flex:0 1 auto;display:flex;align-items:center;justify-content:center;gap:8px;min-width:0;font-weight:600}\n.kd-body{flex:1 1 auto;min-height:0;overflow-y:auto;display:flex;flex-direction:column;align-items:center;padding:0 16px}\n.kd-bar{flex:0 0 88px;height:88px;display:flex;align-items:center;justify-content:center;gap:12px;padding:0 16px}\n.kd button.kd-next{min-height:64px;min-width:160px;font-size:22px}\n.kd button.kd-back{width:44px;height:44px;padding:0;font-size:22px;line-height:1}\n.kd .kd-word{font-size:48px;line-height:1.25;text-align:center;margin:8px 0 0;white-space:nowrap}\n.kd .kd-tr{font-family:var(--k-latin);font-size:24px;font-weight:600;line-height:1.3;text-align:center;white-space:nowrap}\n.kd .kd-tr .kd-st{font-weight:700}\n.kd canvas.kd-pic{display:block;pointer-events:none}\n.kd button.kd-picb{padding:0;border-radius:16px;background:transparent;display:grid;place-items:center;min-width:96px;min-height:96px}\n.kd-wcard{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 0}\n.kd-wcard>.kd-spk{margin-top:8px}\n.kd button.kd-spk{position:relative;padding:0;border-radius:50%;display:grid;place-items:center;line-height:1;background:var(--k-panel)}\n.kd .kd-spk-i{display:block}\n.kd .kd-ring{position:absolute;inset:-4px;border-radius:50%;border:4px solid transparent;pointer-events:none;opacity:0}\n.kd .kd-spk.kd-load .kd-ring{opacity:1;border-color:var(--k-teal) transparent transparent transparent;animation:kd-spin 0.9s linear infinite}\n.kd-cap{position:relative;flex:0 0 auto}\n.kd-cap canvas{display:block}\n.kd-cap .kd-cap-m{position:absolute;left:39%;width:22%;top:71%;height:5%;border-radius:999px;background:var(--k-space);transform-origin:50% 0}\n.kd-cap.kd-talk .kd-cap-m{animation:kd-talk 0.22s ease-in-out infinite alternate}\n.kd-card{background:var(--k-panel);border-radius:20px;padding:20px;display:flex;flex-direction:column;align-items:center;gap:12px;animation:kd-up 0.3s ease-out}\n.kd-stars{display:inline-flex;gap:2px;color:var(--k-soft);font-size:16px;line-height:1}\n.kd-stars i{font-style:normal}\n.kd-stars i.on{color:var(--k-yellow)}\n.kd-dots{display:flex;gap:8px;align-items:center}\n.kd-dots i{width:12px;height:12px;border-radius:50%;background:var(--k-panel);box-shadow:inset 0 0 0 2px var(--k-soft)}\n.kd-dots i.on{background:var(--k-yellow);box-shadow:none}\n.kd-dots i.cur{box-shadow:inset 0 0 0 3px var(--k-yellow)}\n.kd-a-bounce{animation:kd-bounce 0.6s ease-out}\n.kd-a-wiggle{animation:kd-wiggle 0.5s ease-in-out}\n.kd-a-shake{animation:kd-shake 0.45s ease-in-out}\n.kd-a-pop{animation:kd-pop 0.3s ease-out}\n@keyframes kd-spin{to{transform:rotate(360deg)}}\n@keyframes kd-talk{from{transform:scaleY(1)}to{transform:scaleY(3.2)}}\n@keyframes kd-up{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}\n@keyframes kd-bounce{0%,100%{transform:none}30%{transform:translateY(-14px) scale(1.06)}60%{transform:translateY(0) scale(0.97)}}\n@keyframes kd-wiggle{0%,100%{transform:none}25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}\n@keyframes kd-shake{0%,100%{transform:none}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}\n@keyframes kd-pop{0%{transform:scale(1)}50%{transform:scale(1.1)}100%{transform:scale(1)}}\n@keyframes kd-flash{0%,100%{box-shadow:none}50%{box-shadow:0 0 0 6px var(--k-yellow)}}\n@keyframes kd-fade{from{opacity:0}to{opacity:1}}\n@keyframes kd-throb{0%,100%{opacity:1}50%{opacity:0.35}}\n@media (prefers-reduced-motion:reduce){\n  .kd-card{animation:kd-fade 0.3s ease-out}\n  .kd-a-bounce,.kd-a-wiggle,.kd-a-pop{animation:kd-flash 0.3s ease-out}\n  .kd-a-shake{animation:none}\n  .kd .kd-spk.kd-load .kd-ring{animation:kd-throb 1s ease-in-out infinite;border-color:var(--k-teal)}\n}\n/* B-K3: the Star Map (2.4), the Planet (2.5) and Meet (2.6); reduced motion at the end (2.11's table). */\n/* 7.5: above 540 px wide every screen is a column centred at 540 px max; #kd keeps the space background full width. */\n.kd-scr{width:100%;max-width:540px;margin:0 auto}\n.kd-scr[data-screen=\"map\"]{background:var(--k-space)}\n.kd-scr[data-screen=\"map\"]::before,.kd-scr[data-screen=\"map\"]::after{content:\"\";position:absolute;inset:0;pointer-events:none;z-index:0;\n  background-image:radial-gradient(1.5px 1.5px at 12% 18%,#fff 60%,transparent 61%),radial-gradient(1px 1px at 33% 72%,#fff 60%,transparent 61%),\n  radial-gradient(1.5px 1.5px at 58% 35%,#fff 60%,transparent 61%),radial-gradient(1px 1px at 81% 12%,#fff 60%,transparent 61%),\n  radial-gradient(2px 2px at 90% 64%,#ffd166 60%,transparent 61%),radial-gradient(1px 1px at 6% 88%,#fff 60%,transparent 61%);\n  background-size:220px 260px;opacity:0.8;animation:kd-twinkle 3s ease-in-out infinite alternate}\n.kd-scr[data-screen=\"map\"]::after{background-position:110px 130px;background-size:180px 210px;animation-delay:1.5s}\n.kd-scr[data-screen=\"map\"]>*:not(.kd-hello){position:relative;z-index:1}\n.kd .kd-top button{font-size:16px;padding:0 10px;min-height:44px;height:44px;white-space:nowrap}\n.kd-scr[data-screen=\"map\"] .kd-top-l{flex:1 1 auto}\n.kd-scr[data-screen=\"map\"] .kd-top-r{flex:0 0 auto}\n.kd .kd-top button.kd-fx{width:44px;padding:0;font-size:22px;line-height:1}\n.kd .kd-top button.kd-grown{font-size:15px;color:var(--k-soft)}\n/* over the planets: \"Dress-up\" (its look: 20-dress.css) and under it the race; side by side where the screen is low */\n.kd-map-go{flex:0 0 auto;display:flex;flex-direction:column}\n.kd button.kd-race{flex:0 0 auto;display:flex;align-items:center;justify-content:center;gap:10px;width:calc(100% - 20px);max-width:508px;min-height:54px;margin:4px auto 6px;padding:2px 14px;\n  border-radius:27px;background:#8be9ff linear-gradient(90deg,#8be9ff,#9af0b4);color:var(--k-space)}\n.kd button.kd-race .kd-ic{font-size:30px;line-height:36px}\n.kd-race-t{display:flex;flex-direction:column;align-items:center}\n.kd .kd-race-t .kd-pw{font-size:18px;line-height:22px}\n.kd .kd-race-t .kd-he{font-size:19px;line-height:25px}\n@media (max-width:290px){.kd-scr[data-screen=\"map\"] .kd-top{flex:0 0 auto;height:auto;flex-wrap:wrap;gap:4px 8px;padding:6px 8px}.kd-scr[data-screen=\"map\"] .kd-top-l,.kd-scr[data-screen=\"map\"] .kd-top-r{flex:0 0 auto}.kd-scr[data-screen=\"map\"] .kd-top-r{margin-left:auto}}          /* a phone's page at 150 % */\n@media (max-width:260px){.kd-scr[data-screen=\"map\"]{overflow-y:auto}.kd-scr[data-screen=\"map\"]>*{flex:none}.kd-map-body{overflow:visible}.kd .kd-hello{display:none}          /* at 200 %: the whole map moves under the finger, not only a strip of planets */\n .kd button.kd-race{flex-direction:column;gap:0;padding:6px 4px;border-radius:22px}.kd .kd-race-t .kd-pw{font-size:15px;line-height:19px}.kd .kd-race-t .kd-he{font-size:16px;line-height:22px}}          /* a phone's page at 200 % */\n@media (max-width:200px){.kd .kd-scr[data-screen=\"map\"] .kd-top button:not(.kd-fx){font-size:14px;padding:0 6px}}\n@media (max-width:230px){.kd .kd-planets{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media (min-width:700px) and (min-height:900px){.kd button.kd-race{min-height:70px;border-radius:35px}.kd button.kd-race .kd-ic{font-size:38px;line-height:44px}.kd .kd-race-t .kd-pw{font-size:23px;line-height:28px}.kd .kd-race-t .kd-he{font-size:24px;line-height:32px}}\n@media (max-height:500px) and (min-width:480px){.kd .kd-map-go.kd-two{flex-direction:row;justify-content:center;gap:8px;padding:0 10px}.kd .kd-map-go.kd-two button.kd-b{flex:1 1 0;min-width:0;width:auto;max-width:330px;margin:4px 0 6px}}\n.kd-map-body{padding:24px 16px}\n.kd .kd-who{flex:none;max-width:100%;margin:-14px 0 12px;font-size:18px;line-height:24px;font-weight:600;color:#cfd3ff;overflow-wrap:anywhere}\n.kd-planets{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n.kd button.kd-planet{position:relative;background:transparent;padding:14px 0 0;border-radius:16px;min-width:0;\n  display:flex;flex-direction:column;align-items:center;justify-content:flex-start;line-height:1}\n.kd-pl-c{display:grid;place-items:center;border-radius:50%;background:var(--k-teal);box-shadow:inset 0 -6px 0 rgba(20,18,58,.25)}\n.kd-locked .kd-pl-c{background:#4a4870}\n.kd-pl-n{display:block;font-size:16px;font-weight:600;line-height:20px;height:20px;white-space:nowrap;color:var(--k-text)}\n.kd-locked .kd-pl-n{color:#a9a7c6}\n.kd-planet .kd-stars{height:16px}\n.kd-hand{position:absolute;left:50%;top:-14px;margin-left:-14px;width:28px;font-size:28px;line-height:28px;pointer-events:none;\n  z-index:2;animation:kd-hand 0.8s ease-in-out infinite alternate}\n.kd-planet .kd-hand{top:0}   /* clear of the stars of the planet above, also at the top of its bounce */\n.kd-next-pl .kd-pl-c{animation:kd-glow 1.6s ease-in-out infinite}\n.kd-review .kd-pl-c{animation:kd-ring 2.4s ease-in-out infinite}\n.kd-hello{position:absolute;left:12px;bottom:16px;z-index:3;padding:8px;border-radius:50%;background:var(--k-panel);\n  animation:kd-popup 0.45s ease-out;transition:opacity 0.5s}\n.kd-hello.kd-hello-out{opacity:0}\n.kd-hello,.kd-hello *{pointer-events:none}\n.kd .kd-top button.kd-tomap{font-size:17px}\n.kd-pl-title{display:flex;align-items:center;gap:6px;font-size:22px;line-height:28px;font-weight:600;white-space:nowrap}\n.kd-pl-icon{font-size:26px}\n.kd-pl-body{padding:8px 16px 16px}\n.kd-cards{width:100%;max-width:508px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n.kd button.kd-wc{aspect-ratio:1/1;width:100%;min-width:0;padding:0;border-radius:18px;display:flex;flex-direction:column;\n  align-items:center;justify-content:center;gap:6px;background:var(--k-panel)}\n.kd button.kd-wc-new{background:rgba(36,32,94,.55);box-shadow:inset 0 0 0 2px rgba(207,211,255,.25)}\n.kd-q{font-size:40px;font-weight:700;line-height:1;color:var(--k-soft);opacity:0.8}\n.kd-pl-bar{gap:12px}\n.kd button.kd-step{position:relative;font-size:20px;border-radius:20px;white-space:nowrap}\n.kd button.kd-big{min-height:64px;height:64px;min-width:160px}\n.kd button.kd-small{min-height:44px;height:44px;font-size:17px;padding:0 12px}\n.kd button.kd-even{flex:1 1 0;min-height:64px;height:64px;max-width:220px;padding:0 10px}\n.kd button.kd-glow{animation:kd-glow 1.6s ease-in-out infinite}\n.kd-step .kd-hand{top:-34px}\n.kd-meet-body{padding:8px 16px 0}\n.kd-meet-bar{justify-content:space-between;max-width:540px;width:100%;margin:0 auto}\n.kd button.kd-next:disabled{opacity:0.45}\n@keyframes kd-twinkle{from{opacity:0.35}to{opacity:0.9}}\n@keyframes kd-hand{from{transform:translateY(0)}to{transform:translateY(-8px)}}\n@keyframes kd-glow{0%,100%{box-shadow:0 0 0 3px rgba(255,209,102,.9),0 0 10px 2px rgba(255,209,102,.5)}50%{box-shadow:0 0 0 5px rgba(255,209,102,1),0 0 22px 8px rgba(255,209,102,.7)}}\n@keyframes kd-ring{0%,100%{box-shadow:0 0 0 3px rgba(255,111,181,.35)}50%{box-shadow:0 0 0 6px rgba(255,111,181,.8)}}\n@keyframes kd-popup{from{transform:translateY(40px) scale(0.6);opacity:0}to{transform:none;opacity:1}}\n@media (prefers-reduced-motion:reduce){\n  .kd-scr[data-screen=\"map\"]::before,.kd-scr[data-screen=\"map\"]::after{animation:none}\n  .kd-hand{animation:kd-throb 1s ease-in-out infinite}\n  .kd-next-pl .kd-pl-c,.kd button.kd-glow{animation:none;box-shadow:0 0 0 4px rgba(255,209,102,1),0 0 16px 4px rgba(255,209,102,.6)}\n  .kd-review .kd-pl-c{animation:none;box-shadow:0 0 0 4px rgba(255,111,181,.6)}\n  .kd-hello{animation:kd-fade 0.45s ease-out}\n}\n/* B-K4: Play (2.7; 7.2's stack: top bar 64, the captain row 96, 8, the line 64, 12, the pictures, 16), the sticker\n   book and the new-sticker card (2.9); reduced motion at the end (2.11's table). */\n.kd-top-m .kd-play-dots{gap:7px;flex-wrap:nowrap}\n.kd-play-dots i{width:14px;height:14px}\n.kd-play-dots i.star{background:var(--k-yellow);box-shadow:0 0 0 3px rgba(255,209,102,.45)}\n.kd .kd-play-body{padding:0 0 16px}\n.kd-play-cap{flex:0 0 96px;height:96px;display:flex;align-items:center;justify-content:center;gap:20px}\n.kd-line{flex:0 0 64px;height:64px;margin-top:8px;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;\n  overflow:hidden;visibility:hidden}\n.kd-line.on{visibility:visible}\n.kd .kd-line .kd-word{font-size:30px;line-height:36px;margin:0}\n.kd .kd-line .kd-tr{font-size:20px;line-height:26px}\n.kd-pics{flex:0 0 auto;margin-top:12px;width:100%;display:flex;align-items:center;justify-content:center}\n.kd .kd-pics button.kd-picb{flex:0 0 auto;border-radius:16px;position:relative}\n.kd .kd-pics button.kd-picb:disabled{cursor:default}\n.kd .kd-pics button.kd-in{animation:kd-popin 0.28s ease-out}\n.kd .kd-pics button.kd-a-shake{animation:kd-shake 0.45s ease-in-out}\n.kd .kd-pics button.kd-miss{opacity:0.35}\n.kd .kd-pics button.kd-hint{animation:kd-glow 1.2s ease-in-out infinite}\n.kd .kd-pics button.kd-right{animation:kd-bounce 0.6s ease-out}\n.kd .kd-pics button.kd-right::after{content:\"\";position:absolute;inset:-10px;border-radius:22px;pointer-events:none;\n  background:radial-gradient(3px 3px at 10% 20%,#ffd166 60%,transparent 61%),radial-gradient(3px 3px at 88% 14%,#fff 60%,transparent 61%),\n  radial-gradient(4px 4px at 92% 80%,#ffd166 60%,transparent 61%),radial-gradient(3px 3px at 6% 86%,#ff6fb5 60%,transparent 61%),\n  radial-gradient(3px 3px at 50% 2%,#fff 60%,transparent 61%);animation:kd-sparkle 0.7s ease-out forwards}\n.kd-fly{position:absolute;z-index:5;width:28px;height:28px;font-size:28px;line-height:28px;text-align:center;color:var(--k-yellow);\n  pointer-events:none;animation:kd-flyto 0.6s ease-in forwards}\n.kd .kd-end{margin:16px auto 0;width:min(100%,360px)}\n.kd-end-ws{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}\n.kd-end-w{display:flex;flex-direction:column;align-items:center;gap:6px}\n.kd-stk-body{padding:16px}\n.kd-stk-grid{width:100%;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}\n.kd .kd-stk-c{aspect-ratio:1/1;width:100%;min-width:0;padding:0;border-radius:16px;display:grid;place-items:center;background:var(--k-panel)}\n.kd-stk-none{background:rgba(36,32,94,.55)}\n.kd-stk-q{display:grid;place-items:center;border-radius:50%;background:rgba(207,211,255,.12);color:var(--k-soft);opacity:0.6;\n  font-size:28px;font-weight:700;line-height:1}\n.kd .kd-stk-cardbox{justify-content:center;padding:16px}\n.kd .kd-stk-card{width:min(100%,320px);gap:24px;padding:28px 20px}\n.kd-stk-new{width:120px;height:120px}\n.kd-spin-in{animation:kd-spinin 0.8s ease-out}\n@keyframes kd-popin{from{transform:scale(0.4);opacity:0}70%{transform:scale(1.06);opacity:1}to{transform:none}}\n@keyframes kd-sparkle{from{opacity:1;transform:scale(0.8)}to{opacity:0;transform:scale(1.25)}}\n@keyframes kd-flyto{from{transform:none}to{transform:translate(var(--dx),var(--dy)) scale(0.5);opacity:0.9}}\n@keyframes kd-spinin{from{transform:rotate(-540deg) scale(0.1);opacity:0}to{transform:none;opacity:1}}\n@keyframes kd-ring6{0%,100%{box-shadow:0 0 0 4px var(--k-yellow)}}\n@media (prefers-reduced-motion:reduce){\n  .kd .kd-pics button.kd-in,.kd .kd-pics button.kd-a-shake{animation:none}\n  .kd .kd-pics button.kd-right{animation:kd-ring6 0.6s linear}\n  .kd .kd-pics button.kd-right::after{display:none}\n  .kd .kd-pics button.kd-hint{animation:none;box-shadow:0 0 0 4px rgba(255,209,102,1),0 0 16px 4px rgba(255,209,102,.6)}\n  .kd-fly{animation:kd-fade 0.4s ease-out}\n  .kd-spin-in{animation:kd-fade 0.5s ease-out}\n}\n/* B-K6: the level (2.8; 7.2: the HUD 56 or 44 px, the canvas under it; 7.3: \"\u23f8\" 44 x 44, menu buttons 64, the 64 px\n   \"\u2b05 Map\" when the level cannot run); reduced motion at the end (2.11's table). */\n.kd-scr[data-screen=\"level\"]{background:var(--k-space);overflow:hidden}\n.kd-hud{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:0 6px 0 12px;font-size:20px;font-weight:600;line-height:1;white-space:nowrap}\n.kd-hud-n{flex:0 0 auto;display:inline-flex;align-items:center;font-variant-numeric:tabular-nums}\n.kd-waves{flex:1 1 auto;min-width:0;display:flex;align-items:center;justify-content:center;gap:6px;overflow:hidden}\n.kd-waves i{flex:0 0 auto;width:10px;height:10px;border-radius:50%;box-shadow:inset 0 0 0 2px var(--k-soft)}\n.kd-waves i.on{background:var(--k-green);box-shadow:none}\n.kd-waves i.kd-bossdot{width:auto;height:auto;border-radius:0;box-shadow:none;background:none;font-style:normal;font-size:16px;line-height:1;opacity:0.35}\n.kd-waves i.kd-bossdot.on{opacity:1;background:none}\n/* a column under 380 px (kd-lv-narrow, set by 31-level.js layout()): 8 px dots, 4 px gaps, a 14 px boss face, so 7 waves and\n   the boss still fit beside \"\ud83c\udf69 10\", a 3-digit \"\u26a1\" and \"\u23f8\" at 320 px (B-K6-C1) */\n.kd-lv-narrow .kd-hud{gap:6px;padding:0 4px 0 8px}\n.kd-lv-narrow .kd-waves{gap:4px}\n.kd-lv-narrow .kd-waves i{width:8px;height:8px}\n.kd-lv-narrow .kd-waves i.kd-bossdot{width:auto;height:auto;font-size:14px}\n.kd button.kd-pausebtn{flex:0 0 44px;width:44px;height:44px;min-height:44px;padding:0;font-size:20px;line-height:1}\n.kd-stage{position:relative;flex:1 1 auto;min-height:0}\n.kd canvas.kd-lv-cv{display:block;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}\n.kd-lv-layer{position:absolute;inset:0;pointer-events:none;overflow:hidden}\n.kd-menu{position:absolute;z-index:2;display:flex;justify-content:center;gap:8px;padding:8px;border-radius:20px;background:var(--k-panel);\n  box-shadow:0 4px 14px rgba(0,0,0,.45),0 0 0 2px rgba(207,211,255,.25);pointer-events:auto;animation:kd-fade 0.2s ease-out}\n.kd button.kd-rb{flex:0 0 64px;width:64px;height:64px;min-height:64px;padding:2px 0 0;border-radius:14px;background:#3a3585;display:flex;\n  flex-direction:column;align-items:center;justify-content:center;font-size:15px;font-weight:700;line-height:1.1}\n.kd button.kd-rb canvas{display:block}\n.kd button.kd-rb.kd-off{opacity:0.4;filter:grayscale(1)}\n.kd button.kd-upb{flex:0 0 96px;width:96px;font-size:20px}\n.kd button.kd-rb.kd-newbot{animation:kd-hop 0.7s ease-in-out infinite}\n.kd-lv-hand{position:absolute;z-index:3;display:none;width:28px;height:28px;font-size:28px;line-height:28px;text-align:center;pointer-events:none;\n  animation:kd-poke 0.7s ease-in-out infinite alternate}\n.kd button.kd-lv-map{position:absolute;left:8px;top:8px;z-index:5;display:none;height:64px;min-height:64px;padding:0 16px;font-size:20px;border-radius:18px}\n.kd-lv-small .kd-hud{display:none}\n.kd-lv-small button.kd-lv-map{display:block}\n.kd-lv-over{position:absolute;inset:0;z-index:6;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(20,18,58,.55)}\n.kd-lv-over.on{display:flex}\n.kd .kd-pause,.kd .kd-lv-endcard{position:relative;width:min(100%,300px);padding:64px 20px 24px;gap:16px}\n.kd .kd-lv-endcard{padding:24px 20px}\n.kd-lv-ptitle{font-size:28px;line-height:36px;font-weight:700}\n.kd button.kd-lv-pmap{position:absolute;left:10px;top:10px;height:44px;min-height:44px;padding:0 12px;font-size:16px;background:#3a3585}\n.kd button.kd-lv-play,.kd button.kd-lv-again{min-height:64px;height:64px;min-width:180px;font-size:24px;border-radius:20px}\n.kd button.kd-lv-emap{min-height:64px;height:64px;min-width:180px;font-size:20px;border-radius:20px;background:#3a3585}\n@keyframes kd-poke{from{transform:translateY(0)}to{transform:translateY(-9px)}}\n@keyframes kd-hop{0%,100%{transform:none}40%{transform:scale(1.04,1.12)}70%{transform:scale(1.02,0.95)}}\n@media (prefers-reduced-motion:reduce){\n  .kd-lv-hand{animation:kd-throb 1s ease-in-out infinite}\n  .kd button.kd-rb.kd-newbot{animation:none;box-shadow:0 0 0 4px rgba(255,209,102,1),0 0 14px 4px rgba(255,209,102,.6)}\n  .kd-menu{animation:kd-fade 0.2s ease-out}\n}\n/* B-K7: the level, part 2 (2.8, 4.5-4.9; 7.2: the call panel 16 + 56 + 12 + picture + 24, the win card 20 + 48 + 16 + 64 +\n   12 + 64 + 20; 7.3: the order's speaker 44 x 44, the cards' buttons 64 tall); reduced motion at the end (2.11's table). */\n.kd-call{position:absolute;left:0;right:0;bottom:0;z-index:4;display:flex;flex-direction:column;align-items:center;gap:12px;\n  padding:16px 8px 24px;background:var(--k-panel);border-radius:20px 20px 0 0;box-shadow:0 -6px 18px rgba(0,0,0,.4);animation:kd-up 0.3s ease-out}\n.kd-call.kd-out{animation:kd-down 0.26s ease-in forwards;pointer-events:none}\n.kd-call-top{flex:0 0 56px;height:56px;width:100%;display:flex;align-items:center;justify-content:center;gap:12px;min-width:0}\n.kd-call-pics{flex:0 0 auto;display:flex;align-items:center;justify-content:center}\n.kd .kd-call-pics button.kd-picb{flex:0 0 auto;position:relative}\n.kd .kd-call-pics button.kd-picb:disabled{cursor:default}\n.kd .kd-call-pics button.kd-in{animation:kd-popin 0.28s ease-out}\n.kd .kd-call-pics button.kd-a-shake{animation:kd-shake 0.45s ease-in-out}\n.kd .kd-call-pics button.kd-miss{opacity:0.35}\n.kd .kd-call-pics button.kd-hint{animation:kd-glow 1.2s ease-in-out infinite}\n.kd .kd-call-pics button.kd-right{animation:kd-bounce 0.6s ease-out}\n.kd-qline{flex:0 1 auto;min-width:0;display:none;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}\n.kd-qline.on{display:flex}\n.kd .kd-qline .kd-word{font-size:24px;line-height:28px;margin:0}\n.kd .kd-qline .kd-tr{font-size:15px;line-height:18px}\n.kd-ordbar{display:none;flex:1 1 auto;min-width:0;align-items:center;justify-content:center;gap:8px}\n.kd-hud-ord .kd-ordbar{display:flex}\n.kd-hud-ord .kd-snacks,.kd-hud-ord .kd-waves,.kd-hud-ord .kd-energy{display:none}\n.kd-ordbar .kd-spk{flex:0 0 44px}\n/* the 44 px HUD (data-plays hud44): the no-sound line of an order is 26 + 18 px, so it stays inside the HUD (B-K7-C6) */\n.kd-scr[data-plays=\"hud44\"] .kd-ordbar .kd-qline .kd-word{font-size:22px;line-height:26px}\n/* a host too small to play (2.8): the level does not run, so an open call's panel is not shown (B-K7-C1) */\n.kd-lv-small .kd-call{display:none}\n.kd-fly.kd-plus{width:auto;height:28px;font-size:22px;line-height:28px;font-weight:700;white-space:nowrap}\n.kd .kd-lv-endcard{padding:20px;gap:0}\n.kd-lv-stars{flex:0 0 48px;height:48px;margin-bottom:16px;display:flex;gap:8px;align-items:center;justify-content:center;font-size:40px;line-height:48px;color:var(--k-soft)}\n.kd-lv-stars i{font-style:normal}\n.kd-lv-stars i.on{color:var(--k-yellow)}\n.kd button.kd-lv-next{min-height:64px;height:64px;min-width:180px;margin-bottom:12px;font-size:24px;border-radius:20px}\n.kd-lv-row{display:flex;gap:12px;width:100%}\n.kd .kd-lv-row button{flex:1 1 0;min-width:0;min-height:64px;height:64px;padding:0 8px;font-size:20px;border-radius:20px;background:#3a3585;color:var(--k-text)}\n.kd .kd-lv-lose button.kd-lv-again{margin-bottom:12px}\n@keyframes kd-down{from{transform:none;opacity:1}to{transform:translateY(100%);opacity:0}}\n@keyframes kd-fadeout{from{opacity:1}to{opacity:0}}\n@media (prefers-reduced-motion:reduce){\n  .kd-call{animation:kd-fade 0.3s ease-out}\n  .kd-call.kd-out{animation:kd-fadeout 0.26s ease-in forwards}\n  .kd .kd-call-pics button.kd-in,.kd .kd-call-pics button.kd-a-shake{animation:none}\n  .kd .kd-call-pics button.kd-right{animation:kd-ring6 0.6s linear}\n  .kd .kd-call-pics button.kd-hint{animation:none;box-shadow:0 0 0 4px rgba(255,209,102,1),0 0 16px 4px rgba(255,209,102,.6)}\n}\n/* B-KW: the word to read with every picture (2.12; 03-words.js). .kd-pw is the word: one line, never cut off; .kd-ic the picture\n   over it in a small button. Inside a white tile (.kd-picb) it sits in the strip drawPic keeps free at the bottom. */\n.kd .kd-pw{display:block;font-family:var(--k-latin);font-weight:600;line-height:1.2;white-space:nowrap;text-align:center;pointer-events:none}\n.kd .kd-ic{display:block;line-height:1}\n.kd .kd-picb{position:relative}\n.kd .kd-picb>.kd-pw{position:absolute;left:0;right:0;bottom:5px;color:var(--k-space)}\n.kd button.kd-back,.kd .kd-top button.kd-fx,.kd button.kd-pausebtn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px}\n.kd button.kd-back .kd-ic,.kd .kd-top button.kd-fx .kd-ic,.kd button.kd-pausebtn .kd-ic{font-size:19px}\n.kd .kd-top button.kd-fx{width:50px}\n.kd button.kd-spk{align-content:center}\n.kd-ordbar button.kd-spk{border-radius:14px}\n.kd-ordbar .kd-spk .kd-ring{border-radius:18px}\n.kd-planet .kd-pw{height:16px;line-height:16px;color:#c3c1de}\n.kd button.kd-wc{gap:2px}\n.kd-end-ws{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 8px;width:100%}\n.kd-end-ws[data-n=\"1\"]{grid-template-columns:1fr}\n.kd-end-ws[data-n=\"2\"],.kd-end-ws[data-n=\"4\"]{grid-template-columns:repeat(2,minmax(0,1fr))}\n.kd-end-w{gap:3px;min-width:0}\n.kd button.kd-stk-c,.kd .kd-stk-c{aspect-ratio:auto;align-content:center;gap:2px;padding:4px 0}\n.kd .kd-stk-card>.kd-pw{margin:-14px 0}\n.kd-hudc{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:1px}\n.kd-hud-ord .kd-hudc{display:none}\n.kd-hudc .kd-pw,.kd-waves .kd-pw{line-height:16px;color:var(--k-soft)}\n.kd-waves i.kd-bossdot{opacity:1}\n.kd-waves i.kd-bossdot .kd-ic{opacity:0.35;text-align:center}\n.kd-waves i.kd-bossdot.on .kd-ic{opacity:1}\n.kd button.kd-rb .kd-pw{line-height:17px}\n.kd button.kd-rb .kd-rb-c{line-height:17px}\n.kd .kd-lv-tap{position:absolute;z-index:3;display:none;transform:translateX(-50%);padding:0 6px;border-radius:8px;line-height:16px;background:var(--k-space);color:var(--k-text)}\n.kd .kd-lv-stars{position:relative}\n.kd .kd-lv-stars .kd-pw{position:absolute;left:0;right:0;top:46px;line-height:16px;color:var(--k-text)}\n/* the hand at a robot's button touches its lower edge and bobs down, never up over the price; the new robot's button bounces\n   from that edge (kd-hop), so the fingertip stays on it */\n.kd button.kd-rb.kd-newbot{transform-origin:50% 100%}\n@keyframes kd-poke-under{from{transform:translateY(0)}to{transform:translateY(2px)}}\n@media (prefers-reduced-motion:no-preference){.kd-lv-hand.kd-under{animation-name:kd-poke-under}}\n\n/* The mini-games (40-games.js to 43-moon.js; notes/games/SPEC-GAMES.md 9 to 12): the Star Map's button, the Games screen, a game's\n   screen, the stickers. Reduced motion at the end. */\n.kd .kd-top button.kd-over{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:0 6px;min-width:50px}\n.kd .kd-top button.kd-over .kd-ic{font-size:19px}\n.kd .kd-top button.kd-new{animation:kd-glow 1.6s ease-in-out infinite}\n.kd .kd-gm-body{padding:16px;gap:12px}\n.kd button.kd-gm{flex-shrink:0;width:100%;max-width:440px;display:flex;align-items:center;gap:16px;padding:12px;border-radius:24px;text-align:left}\n.kd-gm-pic{flex:0 0 auto;border-radius:18px}\n.kd-gm-r{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;align-items:center;gap:10px}\n.kd-gm-n{font-size:min(21px,5.1vw);line-height:24px;font-weight:700;white-space:nowrap}\n.kd-gm .kd-stars{font-size:22px}\n.kd-gm-p{padding:9px 18px;border-radius:16px;background:var(--k-yellow);color:var(--k-space);font-size:20px;font-weight:700;line-height:26px;white-space:nowrap}\n.kd-gm-t{font-size:22px;font-weight:600}\n/* a game's screen may be wider than the 540 px column of 7.5 where the host is tall (a tablet, a kiosk), so its pictures grow */\n.kd .kd-gm-scr{max-width:max(540px,min(900px,72vh));overflow:hidden}\n.kd-gm-call{flex:0 0 68px;height:68px;display:flex;align-items:center;gap:10px;padding:0 10px}\n.kd-gm-call .kd-cap,.kd-gm-call .kd-spk{flex:0 0 auto}\n.kd-gm-say{flex:1 1 auto;min-width:0;height:62px;border-radius:18px;background:rgba(36,32,94,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}\n.kd-gm-say.on{background:var(--k-panel)}\n.kd .kd-gm-say .kd-word{font-size:27px;line-height:34px;margin:0}\n.kd .kd-gm-say .kd-tr{font-size:16px;line-height:20px}\n.kd .kd-gm-say .kd-q{font-size:30px}\n/* the last words of a round stand there with their English: three lines in the same height */\n.kd .kd-gm-say.kd-three .kd-word{font-size:22px;line-height:27px}\n.kd .kd-gm-say.kd-three .kd-tr{font-size:13px;line-height:16px}\n.kd .kd-gm-say.kd-three .kd-pw{font-size:13px;line-height:16px;color:var(--k-soft)}\n.kd-gm-stage{touch-action:none;overflow:hidden}\n.kd .kd-gm-soon button{pointer-events:none}\n.kd-gm-layer{position:absolute;inset:0;z-index:1}\n.kd-gm-off .kd-gm-layer,.kd-gm-off .kd-jb-hand{visibility:hidden}\n.kd canvas.kd-gm-cv{position:absolute;left:0;top:0;z-index:2;pointer-events:none}\n.kd .kd-gm-pause,.kd .kd-gm-end{width:min(100%,300px)}\n.kd .kd-gm-pause{gap:16px}\n.kd .kd-gm-end .kd-lv-stars{margin-bottom:26px}\n@media (min-width:700px) and (min-height:900px){.kd button.kd-gm{max-width:none;gap:24px;padding:16px}.kd-gm-n{font-size:30px;line-height:36px}.kd-gm .kd-stars{font-size:32px}.kd-gm-p{font-size:26px;line-height:34px;padding:12px 26px}.kd-gm-call{flex-basis:84px;height:84px}.kd-gm-say{height:78px}.kd .kd-gm-say .kd-word{font-size:36px;line-height:44px}.kd .kd-gm-say .kd-tr{font-size:20px;line-height:26px}\n  .kd .kd-gm-say.kd-three .kd-word{font-size:28px;line-height:34px}.kd .kd-gm-say.kd-three .kd-tr,.kd .kd-gm-say.kd-three .kd-pw{font-size:16px;line-height:20px}}\n.kd-jb-pics{position:absolute;inset:0}\n.kd .kd-jb-pics button.kd-picb{position:absolute;touch-action:none}\n.kd .kd-jb-pics button.kd-miss{opacity:0.35}\n.kd .kd-jb-pics button.kd-hint{animation:kd-glow 1.2s ease-in-out infinite;z-index:1}\n.kd .kd-jb-pics button.kd-jb-open{animation:kd-jb-open 0.35s ease-out forwards;pointer-events:none}\n.kd .kd-jb-pics button.kd-jb-out{opacity:0;transition:opacity 0.4s;pointer-events:none}\n.kd-jb-hand{position:absolute;z-index:3;width:44px;margin-left:-22px;pointer-events:none;text-align:center}\n.kd-jb-hand .kd-jb-pt{display:block;font-size:28px;line-height:30px;animation:kd-poke 0.7s ease-in-out infinite alternate}\n.kd-jb-hand.kd-down .kd-jb-pt{animation-name:kd-poke-down}   /* its word stands above it: it pokes away from the word */\n@keyframes kd-poke-down{from{transform:translateY(0)}to{transform:translateY(6px)}}\n.kd .kd-jb-hand .kd-pw{border-radius:8px;background:var(--k-space);line-height:18px}\n.kd .kd-gstk{width:100%;margin-top:16px}\n.kd .kd-gstk-t{font-size:20px;line-height:28px;font-weight:600;text-align:center;margin-bottom:8px}\n@keyframes kd-jb-open{from{transform:none;opacity:1}40%{transform:scale(1.12)}to{transform:scale(0.2);opacity:0}}\n@media (prefers-reduced-motion:reduce){\n  .kd .kd-top button.kd-new,.kd .kd-jb-pics button.kd-hint{animation:none;box-shadow:0 0 0 4px rgba(255,209,102,1),0 0 16px 4px rgba(255,209,102,.6)}\n  .kd .kd-jb-pics button.kd-jb-open{animation:kd-fadeout 0.3s linear forwards}\n  .kd .kd-jb-pics button.kd-a-shake{animation:none}\n  .kd-jb-hand .kd-jb-pt{animation:none}\n}\n\n/* The Dress-up game (44-dress.js): the Star Map's button, the closet, the parcel. The round itself is a mini-game's screen\n   (10-games.css). Reduced motion at the end. */\n.kd button.kd-dr-map{flex:0 0 auto;display:flex;align-items:center;justify-content:center;gap:8px;width:calc(100% - 20px);max-width:508px;min-height:48px;margin:4px auto 6px;padding:0 12px;\n  border-radius:24px;background:#ff9ccb linear-gradient(90deg,#ff9ccb,#ffd166);color:var(--k-space);font-size:20px}\n.kd button.kd-dr-map .kd-ic{font-size:26px;line-height:32px}\n.kd button.kd-dr-map.kd-new{animation:kd-glow 1.6s ease-in-out infinite}\n.kd-dr-wait{justify-content:center;gap:16px;text-align:center}\n.kd canvas.kd-dr-room{position:absolute;left:0;top:0;z-index:0;pointer-events:none}\n.kd-dr-stage{overflow:hidden;touch-action:manipulation}\n.kd .kd-dr .kd-top button.kd-dr-who{display:flex;align-items:center;gap:6px;padding:0 10px 0 6px}\n.kd-dr-say{position:absolute;z-index:3;right:8px;top:8px;width:max(124px,min(39%,230px));padding:8px 4px 10px;border-radius:18px;background:var(--k-panel);text-align:center;opacity:0;transform:translateY(-6px);\n  transition:opacity .18s,transform .18s;pointer-events:none}\n.kd-dr-say.on{opacity:1;transform:none}\n.kd .kd-dr-say .kd-word{font-size:27px;line-height:36px;margin:0;white-space:normal}\n.kd .kd-dr-say .kd-tr{display:inline-block;margin:0 3px;font-size:15px;line-height:20px}\n.kd .kd-dr-say .kd-pw{font-size:15px;line-height:20px;color:var(--k-soft);white-space:normal}\n@media (max-width:359px){.kd .kd-dr-say .kd-pw{font-size:13px;line-height:18px}}\n.kd button.kd-dr-go{position:absolute;z-index:3;right:10px;bottom:12px;min-height:60px;padding:0 16px;border-radius:30px;font-size:21px;box-shadow:0 5px 0 rgba(20,18,58,.35)}\n.kd-dr-tabs{flex:0 0 58px;height:58px;display:flex;gap:4px;padding:6px 6px 2px}\n.kd .kd-dr-tabs button{flex:1 1 0;min-width:0;height:50px;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;border-radius:14px}\n.kd .kd-dr-tabs button .kd-ic{font-size:20px;line-height:25px}\n.kd .kd-dr-tabs button.on{background:var(--k-yellow);color:var(--k-space)}\n.kd-dr-tray{flex:0 0 auto;display:flex;gap:10px;overflow-x:auto;overflow-y:hidden;padding:8px 10px 12px;-webkit-overflow-scrolling:touch}\n.kd-dr-tray::before,.kd-dr-tray::after{content:\"\";margin:auto}\n.kd .kd-dr-tray button{flex:0 0 auto;touch-action:pan-x}\n.kd .kd-dr-tray button.on{box-shadow:0 0 0 4px var(--k-yellow)}\n.kd .kd-dr-parcel{width:min(100%,360px);max-height:100%;gap:14px}\n.kd .kd-dr-parcel .kd-lv-ptitle{text-align:center}\n.kd .kd-dr-parcel .kd-ic{display:inline}\n.kd-dr-new{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;min-height:84px;overflow-y:auto}\n.kd-dr-nt{position:relative}\n.kd .kd-dr-and{flex:1 0 100%;text-align:center}\n.kd .kd-dr-nt canvas{display:block}\n.kd .kd-dr-nt>.kd-pw{position:absolute;left:0;right:0;bottom:4px;color:var(--k-space)}\n@media (min-width:700px) and (min-height:900px){.kd button.kd-dr-map{min-height:60px;font-size:24px}.kd-dr-tabs{flex-basis:72px;height:72px}.kd .kd-dr-tabs button{height:62px}.kd .kd-dr-say .kd-word{font-size:38px;line-height:48px}\n  .kd .kd-dr-say .kd-tr,.kd .kd-dr-say .kd-pw{font-size:20px;line-height:26px}.kd button.kd-dr-go{min-height:72px;font-size:28px;padding:0 26px;border-radius:36px}}\n/* a phone held sideways: the girl beside her things */\n@media (max-height:500px) and (min-width:540px){.kd .kd-dr{max-width:900px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);grid-template-rows:64px 58px minmax(0,1fr)}\n  .kd .kd-dr>.kd-top{grid-column:1/3}.kd .kd-dr>.kd-dr-stage{grid-column:1;grid-row:2/4}.kd .kd-dr>.kd-dr-tabs{grid-column:2;grid-row:2}\n  .kd .kd-dr>.kd-dr-tray{grid-column:2;grid-row:3;flex-wrap:wrap;align-content:flex-start;justify-content:center;overflow-x:hidden;overflow-y:auto}.kd .kd-dr-tray button{touch-action:pan-y}.kd-dr-tray::before,.kd-dr-tray::after{content:none}\n  .kd button.kd-dr-go{min-height:48px;font-size:18px;padding:0 12px}}\n@media (prefers-reduced-motion:reduce){\n  .kd button.kd-dr-map.kd-new{animation:none;box-shadow:0 0 0 4px rgba(255,209,102,1),0 0 16px 4px rgba(255,209,102,.6)}\n  .kd-dr-say{transition:none;transform:none}\n}\n", KW = {"planets":[{"id":"snacks","label":"Snacks","icon":"\ud83c\udf6a"},{"id":"pets","label":"Pets","icon":"\ud83d\udc15"},{"id":"fruit","label":"Fruit","icon":"\ud83c\udf4c"},{"id":"colors","label":"Colors","icon":"\ud83d\udd34"},{"id":"toys","label":"Toys","icon":"\ud83e\ude86"},{"id":"farm","label":"Farm","icon":"\ud83d\udc0e"},{"id":"numbers","label":"Numbers","icon":"1\ufe0f\u20e3"},{"id":"body","label":"Body","icon":"\ud83d\udc40"},{"id":"wild","label":"Wild","icon":"\ud83e\udd81"},{"id":"sky","label":"Sky","icon":"\u2600\ufe0f"},{"id":"food","label":"Food","icon":"\ud83c\udf5e"},{"id":"clothes","label":"Clothes","icon":"\ud83d\udc55"},{"id":"ride","label":"Ride","icon":"\ud83d\ude97"},{"id":"veggies","label":"Veggies","icon":"\ud83c\udf45"},{"id":"sea","label":"Sea","icon":"\ud83d\udc1f"},{"id":"home","label":"Home","icon":"\ud83c\udfe0"},{"id":"music","label":"Music","icon":"\ud83e\udd41"},{"id":"winter","label":"Winter","icon":"\ud83c\udf27\ufe0f"},{"id":"outside","label":"Outside","icon":"\ud83c\udf33"},{"id":"school","label":"School","icon":"\ud83d\udcd5"},{"id":"kitchen","label":"Kitchen","icon":"\ud83c\udf7d\ufe0f"}],"words":[{"id":"n065","p":"snacks","he":"\u05e2\u05d5\u05bc\u05d2\u05b4\u05d9\u05b8\u05bc\u05d4","tr":"u-gi-YA","en":"cookie","emoji":"\ud83c\udf6a"},{"id":"n025","p":"snacks","he":"\u05e4\u05b4\u05bc\u05d9\u05e6\u05b8\u05d4","tr":"PI-tza","en":"pizza","emoji":"\ud83c\udf55"},{"id":"c071","p":"snacks","he":"\u05d2\u05b0\u05bc\u05dc\u05b4\u05d9\u05d3\u05b8\u05d4","tr":"GLI-da","en":"ice cream","emoji":"\ud83c\udf66"},{"id":"n064","p":"snacks","he":"\u05e9\u05c1\u05d5\u05b9\u05e7\u05d5\u05b9\u05dc\u05b8\u05d3","tr":"SHO-ko-lad","en":"chocolate","emoji":"\ud83c\udf6b"},{"id":"c070","p":"snacks","he":"\u05e2\u05d5\u05bc\u05d2\u05b8\u05d4","tr":"u-GA","en":"cake","emoji":"\ud83c\udf70"},{"id":"c049","p":"snacks","he":"\u05de\u05b4\u05d9\u05e5","tr":"mitz","en":"juice","emoji":"\ud83e\uddc3"},{"id":"n030","p":"snacks","he":"\u05d4\u05b7\u05de\u05b0\u05d1\u05bc\u05d5\u05bc\u05e8\u05b0\u05d2\u05b6\u05bc\u05e8","tr":"HAM-bur-ger","en":"hamburger","emoji":"\ud83c\udf54"},{"id":"n024","p":"snacks","he":"\u05e6\u05b4'\u05d9\u05e4\u05b0\u05bc\u05e1","tr":"CHIPS","en":"fries","emoji":"\ud83c\udf5f"},{"id":"d078","p":"pets","he":"\u05db\u05b6\u05bc\u05dc\u05b6\u05d1","tr":"KE-lev","en":"dog","emoji":"\ud83d\udc15"},{"id":"d079","p":"pets","he":"\u05d7\u05b8\u05ea\u05d5\u05bc\u05dc","tr":"kha-TUL","en":"cat","emoji":"\ud83d\udc08"},{"id":"v065","p":"pets","he":"\u05d0\u05b7\u05e8\u05b0\u05e0\u05b8\u05d1","tr":"ar-NAV","en":"rabbit","emoji":"\ud83d\udc07"},{"id":"zc080","p":"pets","he":"\u05ea\u05bc\u05d5\u05bc\u05db\u05b4\u05bc\u05d9","tr":"TU-ki","en":"parrot","emoji":"\ud83e\udd9c"},{"id":"zc081","p":"pets","he":"\u05d0\u05d5\u05b9\u05d2\u05b5\u05e8","tr":"o-GER","en":"hamster","emoji":"\ud83d\udc39"},{"id":"v074","p":"pets","he":"\u05e6\u05b8\u05d1","tr":"TZAV","en":"turtle","emoji":"\ud83d\udc22"},{"id":"n052","p":"fruit","he":"\u05d1\u05b8\u05bc\u05e0\u05b8\u05e0\u05b8\u05d4","tr":"ba-NA-na","en":"banana","emoji":"\ud83c\udf4c"},{"id":"c059","p":"fruit","he":"\u05ea\u05b7\u05bc\u05e4\u05bc\u05d5\u05bc\u05d7\u05b7","tr":"ta-PU-akh","en":"apple","emoji":"\ud83c\udf4e"},{"id":"n053","p":"fruit","he":"\u05e2\u05b2\u05e0\u05b8\u05d1\u05b4\u05d9\u05dd","tr":"a-na-VIM","en":"grapes","emoji":"\ud83c\udf47"},{"id":"n038","p":"fruit","he":"\u05dc\u05b4\u05d9\u05de\u05d5\u05b9\u05df","tr":"li-MON","en":"lemon","emoji":"\ud83c\udf4b"},{"id":"c060","p":"fruit","he":"\u05ea\u05b7\u05bc\u05e4\u05bc\u05d5\u05bc\u05d6","tr":"ta-PUZ","en":"orange","emoji":"\ud83c\udf4a"},{"id":"n055","p":"fruit","he":"\u05ea\u05bc\u05d5\u05bc\u05ea","tr":"TUT","en":"strawberry","emoji":"\ud83c\udf53"},{"id":"n054","p":"fruit","he":"\u05d0\u05b2\u05d1\u05b7\u05d8\u05b4\u05bc\u05d9\u05d7\u05b7","tr":"a-va-TI-akh","en":"watermelon","emoji":"\ud83c\udf49"},{"id":"n059","p":"fruit","he":"\u05d0\u05b7\u05d2\u05b8\u05bc\u05e1","tr":"a-GAS","en":"pear","emoji":"\ud83c\udf50"},{"id":"e083","p":"colors","he":"\u05d0\u05b8\u05d3\u05d5\u05b9\u05dd","tr":"a-DOM","en":"red","emoji":"\ud83d\udd34"},{"id":"e084","p":"colors","he":"\u05db\u05b8\u05bc\u05d7\u05d5\u05b9\u05dc","tr":"ka-KHOL","en":"blue","emoji":"\ud83d\udd35"},{"id":"e085","p":"colors","he":"\u05d9\u05b8\u05e8\u05d5\u05b9\u05e7","tr":"ya-ROK","en":"green","emoji":"\ud83d\udfe2"},{"id":"e086","p":"colors","he":"\u05e6\u05b8\u05d4\u05d5\u05b9\u05d1","tr":"tza-HOV","en":"yellow","emoji":"\ud83d\udfe1"},{"id":"e082","p":"colors","he":"\u05e9\u05b8\u05c1\u05d7\u05d5\u05b9\u05e8","tr":"sha-KHOR","en":"black","emoji":"\u26ab"},{"id":"e081","p":"colors","he":"\u05dc\u05b8\u05d1\u05b8\u05df","tr":"la-VAN","en":"white","emoji":"\u26aa"},{"id":"p054","p":"colors","he":"\u05db\u05b8\u05bc\u05ea\u05d5\u05b9\u05dd","tr":"ka-TOM","en":"orange (color)","emoji":"\ud83d\udfe0"},{"id":"p055","p":"colors","he":"\u05e1\u05b8\u05d2\u05d5\u05b9\u05dc","tr":"sa-GOL","en":"purple","emoji":"\ud83d\udfe3"},{"id":"e087","p":"colors","he":"\u05d7\u05d5\u05bc\u05dd","tr":"KHUM","en":"brown","emoji":"\ud83d\udfe4"},{"id":"zc063","p":"toys","he":"\u05d1\u05bc\u05d5\u05bc\u05d1\u05b8\u05bc\u05d4","tr":"bu-BA","en":"doll","emoji":"\ud83e\ude86"},{"id":"zc069","p":"toys","he":"\u05e7\u05d5\u05bc\u05d1\u05b4\u05bc\u05d9\u05bc\u05d5\u05b9\u05ea","tr":"ku-bi-YOT","en":"blocks","emoji":"\ud83c\udfb2"},{"id":"zc073","p":"toys","he":"\u05e2\u05b2\u05e4\u05b4\u05d9\u05e4\u05d5\u05b9\u05df","tr":"a-fi-FON","en":"kite","emoji":"\ud83e\ude81"},{"id":"zc070","p":"toys","he":"\u05e4\u05b8\u05bc\u05d0\u05d6\u05b6\u05dc","tr":"PA-zel","en":"puzzle","emoji":"\ud83e\udde9"},{"id":"zc064","p":"toys","he":"\u05d3\u05bc\u05d5\u05bc\u05d1\u05b4\u05bc\u05d9","tr":"DU-bi","en":"teddy bear","emoji":"\ud83e\uddf8"},{"id":"s080","p":"toys","he":"\u05e8\u05d5\u05b9\u05d1\u05bc\u05d5\u05b9\u05d8","tr":"RO-bot","en":"robot","emoji":"\ud83e\udd16"},{"id":"zc074","p":"toys","he":"\u05e7\u05d5\u05b9\u05e8\u05b0\u05e7\u05b4\u05d9\u05e0\u05b6\u05d8","tr":"kor-ki-NET","en":"scooter","emoji":"\ud83d\udef4"},{"id":"d081","p":"farm","he":"\u05e1\u05d5\u05bc\u05e1","tr":"SUS","en":"horse","emoji":"\ud83d\udc0e"},{"id":"d082","p":"farm","he":"\u05e4\u05b8\u05bc\u05e8\u05b8\u05d4","tr":"pa-RA","en":"cow","emoji":"\ud83d\udc04"},{"id":"v051","p":"farm","he":"\u05db\u05b6\u05bc\u05d1\u05b6\u05e9\u05c2","tr":"KE-ves","en":"sheep","emoji":"\ud83d\udc11"},{"id":"v063","p":"farm","he":"\u05e2\u05b5\u05d6","tr":"EZ","en":"goat","emoji":"\ud83d\udc10"},{"id":"v050","p":"farm","he":"\u05ea\u05b7\u05bc\u05e8\u05b0\u05e0\u05b0\u05d2\u05d5\u05b9\u05dc\u05b6\u05ea","tr":"tar-ne-GO-let","en":"hen","emoji":"\ud83d\udc14"},{"id":"v066","p":"farm","he":"\u05d1\u05b7\u05bc\u05e8\u05b0\u05d5\u05b8\u05d6","tr":"bar-VAZ","en":"duck","emoji":"\ud83e\udd86"},{"id":"a087","p":"numbers","he":"\u05d0\u05b7\u05d7\u05b7\u05ea","tr":"a-KHAT","en":"one","emoji":"1\ufe0f\u20e3"},{"id":"a088","p":"numbers","he":"\u05e9\u05b0\u05c1\u05ea\u05b7\u05bc\u05d9\u05b4\u05dd","tr":"SHTA-yim","en":"two","emoji":"2\ufe0f\u20e3"},{"id":"a089","p":"numbers","he":"\u05e9\u05b8\u05c1\u05dc\u05d5\u05b9\u05e9\u05c1","tr":"sha-LOSH","en":"three","emoji":"3\ufe0f\u20e3"},{"id":"a090","p":"numbers","he":"\u05d0\u05b7\u05e8\u05b0\u05d1\u05b7\u05bc\u05e2","tr":"AR-ba","en":"four","emoji":"4\ufe0f\u20e3"},{"id":"a091","p":"numbers","he":"\u05d7\u05b8\u05de\u05b5\u05e9\u05c1","tr":"kha-MESH","en":"five","emoji":"5\ufe0f\u20e3"},{"id":"a092","p":"numbers","he":"\u05e9\u05b5\u05c1\u05e9\u05c1","tr":"shesh","en":"six","emoji":"6\ufe0f\u20e3"},{"id":"a093","p":"numbers","he":"\u05e9\u05b6\u05c1\u05d1\u05b7\u05e2","tr":"SHE-va","en":"seven","emoji":"7\ufe0f\u20e3"},{"id":"a094","p":"numbers","he":"\u05e9\u05b0\u05c1\u05de\u05d5\u05b9\u05e0\u05b6\u05d4","tr":"SHMO-ne","en":"eight","emoji":"8\ufe0f\u20e3"},{"id":"a095","p":"numbers","he":"\u05ea\u05b5\u05bc\u05e9\u05b7\u05c1\u05e2","tr":"TE-sha","en":"nine","emoji":"9\ufe0f\u20e3"},{"id":"a096","p":"numbers","he":"\u05e2\u05b6\u05e9\u05b6\u05c2\u05e8","tr":"E-ser","en":"ten","emoji":"\ud83d\udd1f"},{"id":"c083","p":"body","he":"\u05e2\u05b7\u05d9\u05b4\u05df","tr":"A-yin","en":"eye","emoji":"\ud83d\udc40"},{"id":"c084","p":"body","he":"\u05d0\u05d5\u05b9\u05d6\u05b6\u05df","tr":"O-zen","en":"ear","emoji":"\ud83d\udc42"},{"id":"c085","p":"body","he":"\u05d0\u05b7\u05e3","tr":"af","en":"nose","emoji":"\ud83d\udc43"},{"id":"c086","p":"body","he":"\u05e4\u05b6\u05bc\u05d4","tr":"pe","en":"mouth","emoji":"\ud83d\udc44"},{"id":"c088","p":"body","he":"\u05d9\u05b8\u05d3","tr":"yad","en":"hand","emoji":"\u270b"},{"id":"c089","p":"body","he":"\u05e8\u05b6\u05d2\u05b6\u05dc","tr":"RE-gel","en":"leg / foot","emoji":"\ud83e\uddb5"},{"id":"c090","p":"body","he":"\u05dc\u05b5\u05d1","tr":"lev","en":"heart","emoji":"\u2764\ufe0f"},{"id":"v049","p":"wild","he":"\u05d0\u05b7\u05e8\u05b0\u05d9\u05b5\u05d4","tr":"ar-YE","en":"lion","emoji":"\ud83e\udd81"},{"id":"v068","p":"wild","he":"\u05e7\u05d5\u05b9\u05e3","tr":"KOF","en":"monkey","emoji":"\ud83d\udc12"},{"id":"v069","p":"wild","he":"\u05e4\u05b4\u05bc\u05d9\u05dc","tr":"PIL","en":"elephant","emoji":"\ud83d\udc18"},{"id":"v070","p":"wild","he":"\u05d3\u05bc\u05d5\u05b9\u05d1","tr":"DOV","en":"bear","emoji":"\ud83d\udc3b"},{"id":"v072","p":"wild","he":"\u05e9\u05c1\u05d5\u05bc\u05e2\u05b8\u05dc","tr":"shu-AL","en":"fox","emoji":"\ud83e\udd8a"},{"id":"v073","p":"wild","he":"\u05e0\u05b8\u05de\u05b5\u05e8","tr":"na-MER","en":"leopard / tiger","emoji":"\ud83d\udc06"},{"id":"v062","p":"wild","he":"\u05d2\u05b8\u05bc\u05de\u05b8\u05dc","tr":"ga-MAL","en":"camel","emoji":"\ud83d\udc2b"},{"id":"v075","p":"wild","he":"\u05e6\u05b0\u05e4\u05b7\u05e8\u05b0\u05d3\u05b5\u05bc\u05e2\u05b7","tr":"tzfar-DE-a","en":"frog","emoji":"\ud83d\udc38"},{"id":"d061","p":"sky","he":"\u05e9\u05b6\u05c1\u05de\u05b6\u05e9\u05c1","tr":"SHE-mesh","en":"sun","emoji":"\u2600\ufe0f"},{"id":"d062","p":"sky","he":"\u05d9\u05b8\u05e8\u05b5\u05d7\u05b7","tr":"ya-RE-akh","en":"moon","emoji":"\ud83c\udf15"},{"id":"d063","p":"sky","he":"\u05db\u05bc\u05d5\u05b9\u05db\u05b8\u05d1","tr":"ko-KHAV","en":"star","emoji":"\u2b50"},{"id":"v102","p":"sky","he":"\u05db\u05b7\u05bc\u05d3\u05bc\u05d5\u05bc\u05e8 \u05d4\u05b8\u05d0\u05b8\u05e8\u05b6\u05e5","tr":"ka-DUR ha-A-retz","en":"the Earth","emoji":"\ud83c\udf0d"},{"id":"d068","p":"sky","he":"\u05e2\u05b8\u05e0\u05b8\u05df","tr":"a-NAN","en":"cloud","emoji":"\u2601\ufe0f"},{"id":"v099","p":"sky","he":"\u05e7\u05b6\u05e9\u05b6\u05c1\u05ea","tr":"KE-shet","en":"rainbow","emoji":"\ud83c\udf08"},{"id":"c043","p":"food","he":"\u05dc\u05b6\u05d7\u05b6\u05dd","tr":"LE-khem","en":"bread","emoji":"\ud83c\udf5e"},{"id":"c051","p":"food","he":"\u05d2\u05b0\u05bc\u05d1\u05b4\u05d9\u05e0\u05b8\u05d4","tr":"gvi-NA","en":"cheese","emoji":"\ud83e\uddc0"},{"id":"c050","p":"food","he":"\u05d1\u05b5\u05bc\u05d9\u05e6\u05b8\u05d4","tr":"bei-TZA","en":"egg","emoji":"\ud83e\udd5a"},{"id":"c046","p":"food","he":"\u05d7\u05b8\u05dc\u05b8\u05d1","tr":"kha-LAV","en":"milk","emoji":"\ud83e\udd5b"},{"id":"c056","p":"food","he":"\u05e1\u05b8\u05dc\u05b8\u05d8","tr":"sa-LAT","en":"salad","emoji":"\ud83e\udd57"},{"id":"n028","p":"food","he":"\u05db\u05b8\u05bc\u05e8\u05b4\u05d9\u05da\u05b0","tr":"ka-RIKH","en":"sandwich","emoji":"\ud83e\udd6a"},{"id":"c069","p":"food","he":"\u05d3\u05b0\u05bc\u05d1\u05b7\u05e9\u05c1","tr":"dvash","en":"honey","emoji":"\ud83c\udf6f"},{"id":"n026","p":"food","he":"\u05e4\u05b7\u05bc\u05e1\u05b0\u05d8\u05b8\u05d4","tr":"PAS-ta","en":"pasta","emoji":"\ud83c\udf5d"},{"id":"c096","p":"clothes","he":"\u05d7\u05d5\u05bc\u05dc\u05b0\u05e6\u05b8\u05d4","tr":"khul-TZA","en":"shirt","emoji":"\ud83d\udc55"},{"id":"c097","p":"clothes","he":"\u05de\u05b4\u05db\u05b0\u05e0\u05b8\u05e1\u05b7\u05d9\u05b4\u05dd","tr":"mikh-na-SA-yim","en":"pants","emoji":"\ud83d\udc56"},{"id":"c098","p":"clothes","he":"\u05e0\u05b7\u05e2\u05b2\u05dc\u05b7\u05d9\u05b4\u05dd","tr":"na-a-LA-yim","en":"shoes","emoji":"\ud83d\udc5f"},{"id":"c099","p":"clothes","he":"\u05db\u05bc\u05d5\u05b9\u05d1\u05b7\u05e2","tr":"KO-va","en":"hat","emoji":"\ud83e\udde2"},{"id":"p012","p":"clothes","he":"\u05e9\u05b4\u05c2\u05de\u05b0\u05dc\u05b8\u05d4","tr":"sim-LA","en":"dress","emoji":"\ud83d\udc57"},{"id":"p013","p":"clothes","he":"\u05d2\u05b7\u05bc\u05e8\u05b0\u05d1\u05b7\u05bc\u05d9\u05b4\u05dd","tr":"gar-BA-yim","en":"socks","emoji":"\ud83e\udde6"},{"id":"p020","p":"clothes","he":"\u05de\u05b4\u05e9\u05b0\u05c1\u05e7\u05b8\u05e4\u05b7\u05d9\u05b4\u05dd","tr":"mish-ka-FA-yim","en":"glasses","emoji":"\ud83d\udc53"},{"id":"d031","p":"ride","he":"\u05de\u05b0\u05db\u05d5\u05b9\u05e0\u05b4\u05d9\u05ea","tr":"me-kho-NIT","en":"car","emoji":"\ud83d\ude97"},{"id":"d032","p":"ride","he":"\u05d0\u05d5\u05b9\u05d8\u05d5\u05b9\u05d1\u05bc\u05d5\u05bc\u05e1","tr":"O-to-bus","en":"bus","emoji":"\ud83d\ude8c"},{"id":"d033","p":"ride","he":"\u05e8\u05b7\u05db\u05b6\u05bc\u05d1\u05b6\u05ea","tr":"ra-KE-vet","en":"train","emoji":"\ud83d\ude86"},{"id":"d035","p":"ride","he":"\u05d0\u05d5\u05b9\u05e4\u05b7\u05e0\u05b7\u05bc\u05d9\u05b4\u05dd","tr":"o-fa-NA-yim","en":"bicycle","emoji":"\ud83d\udeb2"},{"id":"d034","p":"ride","he":"\u05de\u05b8\u05d8\u05d5\u05b9\u05e1","tr":"ma-TOS","en":"airplane","emoji":"\u2708\ufe0f"},{"id":"u103","p":"ride","he":"\u05de\u05b7\u05e9\u05b8\u05bc\u05c2\u05d0\u05b4\u05d9\u05ea","tr":"ma-sa-IT","en":"truck","emoji":"\ud83d\ude9a"},{"id":"u102","p":"ride","he":"\u05d0\u05d5\u05b9\u05e4\u05b7\u05e0\u05bc\u05d5\u05b9\u05e2\u05b7","tr":"o-fa-NO-a","en":"motorcycle","emoji":"\ud83c\udfcd\ufe0f"},{"id":"c061","p":"veggies","he":"\u05e2\u05b7\u05d2\u05b0\u05d1\u05b8\u05e0\u05b4\u05d9\u05b8\u05bc\u05d4","tr":"ag-va-ni-YA","en":"tomato","emoji":"\ud83c\udf45"},{"id":"c062","p":"veggies","he":"\u05de\u05b0\u05dc\u05b8\u05e4\u05b0\u05e4\u05d5\u05b9\u05df","tr":"me-la-fe-FON","en":"cucumber","emoji":"\ud83e\udd52"},{"id":"n039","p":"veggies","he":"\u05d2\u05b6\u05bc\u05d6\u05b6\u05e8","tr":"GE-zer","en":"carrot","emoji":"\ud83e\udd55"},{"id":"c063","p":"veggies","he":"\u05ea\u05b7\u05bc\u05e4\u05bc\u05d5\u05bc\u05d7\u05b7 \u05d0\u05b2\u05d3\u05b8\u05de\u05b8\u05d4","tr":"ta-PU-akh a-da-MA","en":"potato","emoji":"\ud83e\udd54"},{"id":"n042","p":"veggies","he":"\u05d0\u05b8\u05d1\u05d5\u05b9\u05e7\u05b8\u05d3\u05d5\u05b9","tr":"a-vo-KA-do","en":"avocado","emoji":"\ud83e\udd51"},{"id":"n046","p":"veggies","he":"\u05ea\u05b4\u05bc\u05d9\u05e8\u05b8\u05e1","tr":"TI-ras","en":"corn","emoji":"\ud83c\udf3d"},{"id":"n040","p":"veggies","he":"\u05d7\u05b7\u05e1\u05b8\u05bc\u05d4","tr":"KHA-sa","en":"lettuce","emoji":"\ud83e\udd6c"},{"id":"c067","p":"veggies","he":"\u05e4\u05b4\u05bc\u05dc\u05b0\u05e4\u05b5\u05bc\u05dc","tr":"pil-PEL","en":"pepper","emoji":"\ud83c\udf36\ufe0f"},{"id":"c054","p":"sea","he":"\u05d3\u05b8\u05bc\u05d2","tr":"dag","en":"fish","emoji":"\ud83d\udc1f"},{"id":"v076","p":"sea","he":"\u05d3\u05bc\u05d5\u05b9\u05dc\u05b0\u05e4\u05b4\u05d9\u05df","tr":"dol-FIN","en":"dolphin","emoji":"\ud83d\udc2c"},{"id":"d029","p":"sea","he":"\u05d9\u05b8\u05dd","tr":"YAM","en":"sea","emoji":"\ud83c\udf0a"},{"id":"d028","p":"sea","he":"\u05d7\u05d5\u05b9\u05e3","tr":"KHOF","en":"beach","emoji":"\ud83c\udfd6\ufe0f"},{"id":"o062","p":"sea","he":"\u05d3\u05b0\u05bc\u05dc\u05b4\u05d9","tr":"dli","en":"bucket","emoji":"\ud83e\udea3"},{"id":"u100","p":"sea","he":"\u05d0\u05d5\u05b9\u05e0\u05b4\u05d9\u05b8\u05bc\u05d4","tr":"o-ni-YA","en":"ship","emoji":"\ud83d\udea2"},{"id":"c021","p":"home","he":"\u05d1\u05b7\u05bc\u05d9\u05b4\u05ea","tr":"BA-yit","en":"house / home","emoji":"\ud83c\udfe0"},{"id":"c025","p":"home","he":"\u05d3\u05b6\u05bc\u05dc\u05b6\u05ea","tr":"DE-let","en":"door","emoji":"\ud83d\udeaa"},{"id":"c026","p":"home","he":"\u05d7\u05b7\u05dc\u05bc\u05d5\u05b9\u05df","tr":"kha-LON","en":"window","emoji":"\ud83e\ude9f"},{"id":"c028","p":"home","he":"\u05db\u05b4\u05bc\u05e1\u05b5\u05bc\u05d0","tr":"ki-SE","en":"chair","emoji":"\ud83e\ude91"},{"id":"c029","p":"home","he":"\u05de\u05b4\u05d8\u05b8\u05bc\u05d4","tr":"mi-TA","en":"bed","emoji":"\ud83d\udecf\ufe0f"},{"id":"c030","p":"home","he":"\u05de\u05b7\u05e4\u05b0\u05ea\u05b5\u05bc\u05d7\u05b7","tr":"maf-TE-akh","en":"key","emoji":"\ud83d\udd11"},{"id":"c039","p":"home","he":"\u05e1\u05b7\u05e4\u05b8\u05bc\u05d4","tr":"sa-PA","en":"sofa","emoji":"\ud83d\udecb\ufe0f"},{"id":"m027","p":"home","he":"\u05e9\u05b8\u05c1\u05e2\u05d5\u05b9\u05df","tr":"sha-ON","en":"clock","emoji":"\u23f0"},{"id":"t084","p":"music","he":"\u05ea\u05bc\u05d5\u05b9\u05e3","tr":"TOF","en":"drum","emoji":"\ud83e\udd41"},{"id":"t040","p":"music","he":"\u05d2\u05b4\u05bc\u05d9\u05d8\u05b8\u05e8\u05b8\u05d4","tr":"gi-TA-ra","en":"guitar","emoji":"\ud83c\udfb8"},{"id":"d057","p":"music","he":"\u05e9\u05b4\u05c1\u05d9\u05e8","tr":"SHIR","en":"song","emoji":"\ud83c\udfb5"},{"id":"t090","p":"music","he":"\u05e8\u05b4\u05e7\u05bc\u05d5\u05bc\u05d3","tr":"ri-KUD","en":"dance","emoji":"\ud83d\udc83"},{"id":"d060","p":"music","he":"\u05de\u05b0\u05e1\u05b4\u05d1\u05b8\u05bc\u05d4","tr":"me-si-BA","en":"party","emoji":"\ud83e\udd73"},{"id":"zc065","p":"music","he":"\u05d1\u05b8\u05bc\u05dc\u05d5\u05b9\u05df","tr":"ba-LON","en":"balloon","emoji":"\ud83c\udf88"},{"id":"d059","p":"music","he":"\u05de\u05b7\u05ea\u05b8\u05bc\u05e0\u05b8\u05d4","tr":"ma-ta-NA","en":"gift","emoji":"\ud83c\udf81"},{"id":"d065","p":"winter","he":"\u05d2\u05b6\u05bc\u05e9\u05b6\u05c1\u05dd","tr":"GE-shem","en":"rain","emoji":"\ud83c\udf27\ufe0f"},{"id":"d067","p":"winter","he":"\u05e9\u05b6\u05c1\u05dc\u05b6\u05d2","tr":"SHE-leg","en":"snow","emoji":"\u2744\ufe0f"},{"id":"p043","p":"winter","he":"\u05de\u05b4\u05d8\u05b0\u05e8\u05b4\u05d9\u05b8\u05bc\u05d4","tr":"mit-ri-YA","en":"umbrella","emoji":"\u2602\ufe0f"},{"id":"p041","p":"winter","he":"\u05e6\u05b8\u05e2\u05b4\u05d9\u05e3","tr":"tza-IF","en":"scarf","emoji":"\ud83e\udde3"},{"id":"p042","p":"winter","he":"\u05db\u05b0\u05bc\u05e4\u05b8\u05e4\u05d5\u05b9\u05ea","tr":"kfa-FOT","en":"gloves","emoji":"\ud83e\udde4"},{"id":"p037","p":"winter","he":"\u05de\u05b7\u05d2\u05b8\u05bc\u05e4\u05b7\u05d9\u05b4\u05dd","tr":"ma-ga-FA-yim","en":"boots","emoji":"\ud83e\udd7e"},{"id":"c100","p":"winter","he":"\u05de\u05b0\u05e2\u05b4\u05d9\u05dc","tr":"me-IL","en":"coat","emoji":"\ud83e\udde5"},{"id":"d069","p":"outside","he":"\u05e2\u05b5\u05e5","tr":"ETZ","en":"tree","emoji":"\ud83c\udf33"},{"id":"d070","p":"outside","he":"\u05e4\u05b6\u05bc\u05e8\u05b7\u05d7","tr":"PE-rakh","en":"flower","emoji":"\ud83c\udf38"},{"id":"v012","p":"outside","he":"\u05e2\u05b8\u05dc\u05b6\u05d4","tr":"a-LE","en":"leaf","emoji":"\ud83c\udf43"},{"id":"v054","p":"outside","he":"\u05d3\u05b0\u05bc\u05d1\u05d5\u05b9\u05e8\u05b8\u05d4","tr":"dvo-RA","en":"bee","emoji":"\ud83d\udc1d"},{"id":"v055","p":"outside","he":"\u05e0\u05b0\u05de\u05b8\u05dc\u05b8\u05d4","tr":"ne-ma-LA","en":"ant","emoji":"\ud83d\udc1c"},{"id":"v058","p":"outside","he":"\u05e4\u05b7\u05bc\u05e8\u05b0\u05e4\u05b7\u05bc\u05e8","tr":"par-PAR","en":"butterfly","emoji":"\ud83e\udd8b"},{"id":"v067","p":"outside","he":"\u05d9\u05d5\u05b9\u05e0\u05b8\u05d4","tr":"yo-NA","en":"pigeon / dove","emoji":"\ud83d\udd4a\ufe0f"},{"id":"d074","p":"outside","he":"\u05d0\u05b6\u05d1\u05b6\u05df","tr":"E-ven","en":"stone","emoji":"\ud83e\udea8"},{"id":"d071","p":"outside","he":"\u05d4\u05b7\u05e8","tr":"HAR","en":"mountain","emoji":"\u26f0\ufe0f"},{"id":"d050","p":"school","he":"\u05e1\u05b5\u05e4\u05b6\u05e8","tr":"SE-fer","en":"book","emoji":"\ud83d\udcd5"},{"id":"t026","p":"school","he":"\u05e2\u05b4\u05e4\u05b8\u05bc\u05e8\u05d5\u05b9\u05df","tr":"i-pa-RON","en":"pencil","emoji":"\u270f\ufe0f"},{"id":"d053","p":"school","he":"\u05e2\u05b5\u05d8","tr":"ET","en":"pen","emoji":"\ud83d\udd8a\ufe0f"},{"id":"t025","p":"school","he":"\u05de\u05b7\u05d7\u05b0\u05d1\u05b6\u05bc\u05e8\u05b6\u05ea","tr":"makh-BE-ret","en":"notebook","emoji":"\ud83d\udcd3"},{"id":"o104","p":"school","he":"\u05de\u05b4\u05e1\u05b0\u05e4\u05b8\u05bc\u05e8\u05b7\u05d9\u05b4\u05dd","tr":"mis-pa-RA-yim","en":"scissors","emoji":"\u2702\ufe0f"},{"id":"p074","p":"school","he":"\u05ea\u05b4\u05bc\u05d9\u05e7 \u05d2\u05b7\u05bc\u05d1","tr":"TIK GAV","en":"backpack","emoji":"\ud83c\udf92"},{"id":"d022","p":"school","he":"\u05d1\u05b5\u05bc\u05d9\u05ea \u05e1\u05b5\u05e4\u05b6\u05e8","tr":"BEIT SE-fer","en":"school","emoji":"\ud83c\udfeb"},{"id":"d048","p":"school","he":"\u05de\u05b7\u05d7\u05b0\u05e9\u05b5\u05c1\u05d1","tr":"makh-SHEV","en":"computer","emoji":"\ud83d\udcbb"},{"id":"c075","p":"kitchen","he":"\u05e6\u05b7\u05dc\u05b7\u05bc\u05d7\u05b7\u05ea","tr":"tza-LA-khat","en":"plate","emoji":"\ud83c\udf7d\ufe0f"},{"id":"c076","p":"kitchen","he":"\u05db\u05bc\u05d5\u05b9\u05e1","tr":"kos","en":"cup / glass","emoji":"\ud83e\udd64"},{"id":"c078","p":"kitchen","he":"\u05db\u05b7\u05bc\u05e3","tr":"kaf","en":"spoon","emoji":"\ud83e\udd44"},{"id":"c080","p":"kitchen","he":"\u05d1\u05b7\u05bc\u05e7\u05b0\u05d1\u05bc\u05d5\u05bc\u05e7","tr":"bak-BUK","en":"bottle","emoji":"\ud83c\udf7c"},{"id":"n086","p":"kitchen","he":"\u05e7\u05b0\u05e2\u05b8\u05e8\u05b8\u05d4","tr":"ke-a-RA","en":"bowl","emoji":"\ud83e\udd63"},{"id":"c042","p":"kitchen","he":"\u05de\u05b7\u05d9\u05b4\u05dd","tr":"MA-yim","en":"water","emoji":"\ud83d\udca7"}],"voice":{"where":"\u05d0\u05b5\u05d9\u05e4\u05b9\u05d4?","here":"\u05d4\u05b4\u05e0\u05b5\u05bc\u05d4!","well":"\u05db\u05b8\u05bc\u05dc \u05d4\u05b7\u05db\u05b8\u05bc\u05d1\u05d5\u05b9\u05d3!","great":"\u05d9\u05d5\u05b9\u05e4\u05b4\u05d9!","excellent":"\u05de\u05b0\u05e6\u05d5\u05bc\u05d9\u05b8\u05bc\u05df!","right":"\u05e0\u05b8\u05db\u05d5\u05b9\u05df!","wow":"\u05d5\u05b7\u05d5\u05d0\u05d5!","almost":"\u05db\u05b4\u05bc\u05de\u05b0\u05e2\u05b7\u05d8!","again":"\u05e2\u05d5\u05b9\u05d3 \u05e4\u05b7\u05bc\u05e2\u05b7\u05dd!","go":"\u05d9\u05b7\u05d0\u05dc\u05b0\u05dc\u05b8\u05d4!","safe":"\u05d4\u05b7\u05d7\u05b2\u05d8\u05b4\u05d9\u05e4\u05b4\u05d9\u05dd \u05d1\u05b0\u05bc\u05d8\u05d5\u05bc\u05d7\u05b4\u05d9\u05dd!","big":"\u05d7\u05b7\u05d9\u05b0\u05d6\u05b8\u05e8 \u05d2\u05b8\u05bc\u05d3\u05d5\u05b9\u05dc!","bye":"\u05dc\u05b0\u05d4\u05b4\u05ea\u05b0\u05e8\u05b8\u05d0\u05d5\u05b9\u05ea!","sticker":"\u05de\u05b7\u05d3\u05b0\u05d1\u05b5\u05bc\u05e7\u05b8\u05d4 \u05d7\u05b2\u05d3\u05b8\u05e9\u05b8\u05c1\u05d4!","hello":"\u05e9\u05b8\u05c1\u05dc\u05d5\u05b9\u05dd!","wear":"\u05de\u05b8\u05d4 \u05dc\u05d5\u05b9\u05d1\u05b0\u05e9\u05b4\u05c1\u05d9\u05dd?","beautiful":"\u05d0\u05b5\u05d9\u05d6\u05b6\u05d4 \u05d9\u05b9\u05e4\u05b4\u05d9!"},"pantry":["\ud83c\udf69","\ud83e\uddc1","\ud83c\udf6d","\ud83c\udf6c","\ud83e\udd68","\ud83c\udf7f","\ud83e\udd50","\ud83e\uddc7","\ud83e\udd5e","\ud83c\udf6e"],"stickers":["\ud83d\ude80","\ud83d\udef8","\ud83e\ude90","\ud83c\udf1f","\u2604\ufe0f","\ud83d\udef0\ufe0f","\ud83d\udd2d","\ud83c\udf20","\ud83c\udf0c","\ud83d\udc7d","\ud83e\uddd1\u200d\ud83d\ude80","\ud83d\udce1","\ud83c\udf1e","\ud83c\udf1d","\ud83c\udf1b","\ud83e\uddea","\ud83e\uddf2","\ud83d\udd0b","\ud83d\udd79\ufe0f","\ud83c\udf9b\ufe0f","\ud83d\udcab"],"rare":["\ud83e\udd84","\ud83d\udc8e","\ud83d\udc51"],"never":[["c021","c025"],["c021","c026"],["d069","v012"],["d074","d071"],["d029","d028"],["c054","v076"],["c043","n028"],["c078","n086"],["c078","c075"],["d050","t025"],["e083","e085"],["e083","e087"],["e083","p054"],["e085","p054"],["e085","e087"],["e084","p055"],["e086","p054"]],"alike":[["n065","c070"],["n025","c049"],["c059","c060"],["c059","n054"],["e083","p054"],["e084","e082"],["e084","p054"],["e084","p055"],["zc063","zc064"],["d082","v066"],["a089","a091"],["a089","a092"],["a091","a092"],["a092","a093"],["c046","c056"],["c097","p020"],["c098","p013"],["d035","u102"],["v076","o062"],["c026","m027"],["t040","d059"],["d050","d022"],["t025","d048"]],"dress":[{"id":"dress","he":"\u05e9\u05b4\u05c2\u05de\u05b0\u05dc\u05b8\u05d4","tr":"sim-LA","en":"dress"},{"id":"pajamas","he":"\u05e4\u05b4\u05bc\u05d9\u05d2\u05b8'\u05de\u05b8\u05d4","tr":"pi-JA-ma","en":"pajamas"},{"id":"overalls","he":"\u05e1\u05b7\u05e8\u05b0\u05d1\u05b8\u05bc\u05dc","tr":"sar-BAL","en":"overalls"},{"id":"rainbow","he":"\u05e7\u05b6\u05e9\u05b6\u05c1\u05ea","tr":"KE-shet","en":"rainbow"},{"id":"pink","he":"\u05d5\u05b8\u05e8\u05d5\u05b9\u05d3","tr":"va-ROD","en":"pink"},{"id":"red","he":"\u05d0\u05b8\u05d3\u05d5\u05b9\u05dd","tr":"a-DOM","en":"red"},{"id":"blue","he":"\u05db\u05b8\u05bc\u05d7\u05d5\u05b9\u05dc","tr":"ka-KHOL","en":"blue"},{"id":"yellow","he":"\u05e6\u05b8\u05d4\u05d5\u05b9\u05d1","tr":"tza-HOV","en":"yellow"},{"id":"green","he":"\u05d9\u05b8\u05e8\u05d5\u05b9\u05e7","tr":"ya-ROK","en":"green"},{"id":"purple","he":"\u05e1\u05b8\u05d2\u05d5\u05b9\u05dc","tr":"sa-GOL","en":"purple"},{"id":"orange","he":"\u05db\u05b8\u05bc\u05ea\u05d5\u05b9\u05dd","tr":"ka-TOM","en":"orange"},{"id":"white","he":"\u05dc\u05b8\u05d1\u05b8\u05df","tr":"la-VAN","en":"white"},{"id":"black","he":"\u05e9\u05b8\u05c1\u05d7\u05d5\u05b9\u05e8","tr":"sha-KHOR","en":"black"},{"id":"shoes","he":"\u05e0\u05b7\u05e2\u05b2\u05dc\u05b7\u05d9\u05b4\u05dd","tr":"na-a-LA-yim","en":"shoes"},{"id":"sneakers","he":"\u05e0\u05b7\u05e2\u05b2\u05dc\u05b5\u05d9 \u05e1\u05b0\u05e4\u05bc\u05d5\u05b9\u05e8\u05b0\u05d8","tr":"na-a-LEY SPORT","en":"sneakers"},{"id":"boots","he":"\u05de\u05b7\u05d2\u05b8\u05bc\u05e4\u05b7\u05d9\u05b4\u05dd","tr":"ma-ga-FA-yim","en":"boots"},{"id":"slippers","he":"\u05e0\u05b7\u05e2\u05b2\u05dc\u05b5\u05d9 \u05d1\u05b7\u05bc\u05d9\u05b4\u05ea","tr":"na-a-LEY BA-yit","en":"slippers"},{"id":"skates","he":"\u05d2\u05b7\u05bc\u05dc\u05b0\u05d2\u05b4\u05bc\u05dc\u05b4\u05bc\u05d9\u05bc\u05d5\u05b9\u05ea","tr":"gal-gi-li-YOT","en":"skates"},{"id":"crown","he":"\u05db\u05b6\u05bc\u05ea\u05b6\u05e8","tr":"KE-ter","en":"crown"},{"id":"flowers","he":"\u05e4\u05b0\u05bc\u05e8\u05b8\u05d7\u05b4\u05d9\u05dd","tr":"pra-KHIM","en":"flowers"},{"id":"ears","he":"\u05d0\u05b8\u05d6\u05b0\u05e0\u05b5\u05d9 \u05d7\u05b8\u05ea\u05d5\u05bc\u05dc","tr":"oz-NEY kha-TUL","en":"cat ears"},{"id":"ribbon","he":"\u05e1\u05b6\u05e8\u05b6\u05d8","tr":"SE-ret","en":"ribbon"},{"id":"hat","he":"\u05db\u05bc\u05d5\u05b9\u05d1\u05b7\u05e2","tr":"KO-va","en":"hat"},{"id":"glasses","he":"\u05de\u05b4\u05e9\u05b0\u05c1\u05e7\u05b8\u05e4\u05b7\u05d9\u05b4\u05dd","tr":"mish-ka-FA-yim","en":"glasses"},{"id":"mask","he":"\u05de\u05b7\u05e1\u05b5\u05bc\u05db\u05b8\u05d4","tr":"ma-se-KHA","en":"mask"},{"id":"necklace","he":"\u05e9\u05b7\u05c1\u05e8\u05b0\u05e9\u05b6\u05c1\u05e8\u05b6\u05ea","tr":"shar-SHE-ret","en":"necklace"},{"id":"bag","he":"\u05ea\u05b4\u05bc\u05d9\u05e7","tr":"TIK","en":"bag"},{"id":"wand","he":"\u05e9\u05b7\u05c1\u05e8\u05b0\u05d1\u05b4\u05d9\u05d8","tr":"shar-VIT","en":"wand"},{"id":"wings","he":"\u05db\u05b0\u05bc\u05e0\u05b8\u05e4\u05b7\u05d9\u05b4\u05dd","tr":"kna-FA-yim","en":"wings"},{"id":"flower","he":"\u05e4\u05b6\u05bc\u05e8\u05b7\u05d7","tr":"PE-rakh","en":"flower"},{"id":"star","he":"\u05db\u05bc\u05d5\u05b9\u05db\u05b8\u05d1","tr":"ko-KHAV","en":"star"},{"id":"butterfly","he":"\u05e4\u05b7\u05bc\u05e8\u05b0\u05e4\u05b7\u05bc\u05e8","tr":"par-PAR","en":"butterfly"},{"id":"heart","he":"\u05dc\u05b5\u05d1","tr":"lev","en":"heart"},{"id":"ring","he":"\u05d8\u05b7\u05d1\u05b7\u05bc\u05e2\u05b7\u05ea","tr":"ta-BA-at","en":"ring"},{"id":"comb","he":"\u05de\u05b7\u05e1\u05b0\u05e8\u05b5\u05e7","tr":"mas-REK","en":"comb"},{"id":"brush","he":"\u05de\u05b4\u05d1\u05b0\u05e8\u05b6\u05e9\u05b6\u05c1\u05ea","tr":"miv-RE-shet","en":"brush"},{"id":"dryer","he":"\u05de\u05b0\u05d9\u05b7\u05d1\u05b5\u05bc\u05e9\u05c1 \u05e9\u05b5\u05c2\u05e2\u05b8\u05e8","tr":"me-ya-BESH se-AR","en":"hair dryer"},{"id":"polish","he":"\u05dc\u05b7\u05e7","tr":"LAK","en":"nail polish"},{"id":"gift","he":"\u05de\u05b7\u05ea\u05b8\u05bc\u05e0\u05b8\u05d4","tr":"ma-ta-NA","en":"gift"}],"art":{"v":"f78cd963","px":400,"t":{"maya_body":[1,1,150,663,-0.1875,0.7175],"noa_body":[153,1,150,663,-0.1875,0.7175],"lia_body":[305,1,150,663,-0.1875,0.7175],"gown":[457,1,442,600],"mermaid":[901,1,403,600],"rainbow":[1306,1,425,560],"overalls":[1733,1,264,560],"pajamas":[1,666,297,560],"lia_back":[300,666,290,527,-0.3625,1.3775],"bowdress":[592,666,383,520],"cape":[977,666,420,520],"tutu":[1399,666,437,440],"wings":[1,1228,420,378],"noa_head":[423,1228,429,372,-0.53,1.535],"lia_head":[854,1228,347,360,-0.435,1.37],"maya_head":[1203,1228,350,307,-0.4375,1.3725],"maya_tails":[1555,1228,488,303,-0.61,1.195],"maya_arm":[1838,666,52,260,-0.055,0.055],"noa_arm":[1892,666,52,260,-0.055,0.055],"lia_arm":[1946,666,52,260,-0.055,0.055],"boots":[1,1608,227,250],"skates":[230,1608,250,250],"partyhat":[482,1608,170,250],"bag":[654,1608,210,250],"necklace":[866,1608,214,250],"wand":[1082,1608,134,250],"polish":[1218,1608,123,250],"polishrainbow":[1343,1608,122,250],"comb":[1467,1608,99,250],"brush":[1568,1608,157,250],"dryer":[1727,1608,216,250],"bow":[1,1860,250,248],"ballet":[253,1860,250,240],"clipflower":[505,1860,250,240],"clipstar":[757,1860,250,237],"glitter":[1009,1860,250,236],"sneakers":[1261,1860,250,220],"ears":[1513,1860,250,220],"ringflower":[1765,1860,250,205],"clipbutterfly":[1,2110,250,192],"ringblue":[253,2110,250,189],"slippers":[505,2110,250,186],"ringstar":[757,2110,250,181],"ringheart":[1009,2110,250,164],"crown":[1261,2110,250,163],"noa_blink":[1523,2120,176,141,-0.22,1.0975],"noa_happy":[1721,2120,176,141,-0.22,1.0975],"noa_wow":[11,2314,176,141,-0.22,1.0975],"maya_blink":[209,2314,176,139,-0.22,1.0925],"maya_happy":[407,2314,176,139,-0.22,1.0925],"maya_wow":[605,2314,176,139,-0.22,1.0925],"lia_blink":[803,2314,176,139,-0.22,1.0925],"lia_happy":[1001,2314,176,139,-0.22,1.0925],"lia_wow":[1199,2314,176,139,-0.22,1.0925],"clipbow":[1387,2304,250,155],"tiara":[1639,2304,250,140],"mask":[1,2467,250,138],"flowers":[253,2467,250,123],"starglasses":[505,2467,250,116],"heartglasses":[757,2467,250,105],"roundglasses":[1009,2467,250,98]}}};
/* === 00-core.js === */
/* ---------- Kids core (notes/kids/SPEC-KIDS.md 8.4): K, the word data, DOM and timer helpers ----------
   Top-level code here only defines things: no DOM before mount, so the level simulation can run in a Node vm (T-K39).
   KD_CSS and KW are declared by the build (kids/build_kids.py step 4). */

/* the level constants (4.11), identical to notes/kids/tools/level_sim.js (T-K39 compares them) */
const K = {
  STEP: 1 / 30,
  COLS: 8, ROWS: 13,
  SNACKS: 10,
  START_ENERGY: 70,
  SPAWN_GAP: 1.6,
  WAVE_GAP: 12,
  FIRST_WAVE_AT: 3,
  CALL_RIGHT: 15, CALL_LATER: 5,
  COMBO_N: 3, COMBO_GIGGLES: 3,
  CLOUD: { r: 1.6, every: 0.5, g: 1, s: 6 },
  PUDDLE: { r: 1.4, slow: 0.4, s: 8 },
  ORDER_AFTER: 5,
  SLOT_GAP: 3,
  ROBOTS: {
    bubble: { cost: 20, r: 2.3, every: 0.8, g: 1, up: 25, lv2: { r: 2.6, every: 0.5 } },
    tickle: { cost: 30, r: 2.0, every: 1.2, g: 1, area: true, up: 30, lv2: { r: 2.2, every: 0.8 } },
    lullaby: { cost: 25, r: 2.0, every: 2.0, g: 1, area: true, slow: 0.5, up: 25, lv2: { r: 2.3, every: 1.6, slow: 0.35 } },
  },
  UNLOCK: { bubble: 0, tickle: 1, lullaby: 3 },
  ALIENS: {
    wobbler: { g: 5, v: 0.8, e: 2, eat: 1 },
    zoomer: { g: 3, v: 1.35, e: 2, eat: 1 },
    chonk: { g: 14, v: 0.5, e: 4, eat: 1 },
    boss: { g: 50, v: 0.5, e: 0, eat: 3 },
  },
  SCALE: 0.05,
  BOSS_PER: 5,
  BALLOON: { first: 12, later: 4 },
  MERCY: 20, MERCY_MAX: 40,
};

/* the mount: the shadow root, the app's api, the mount id (every async continuation checks it and stops), the name of the child
   who plays ('' when the app has one player) */
let ROOT = null, API = null, MID = 0, NAME = '';

/* the embedded word data (KW): look-ups by id, built on first use */
let KWI = null;
const kwi = () => KWI || (KWI = {
  w: new Map(KW.words.map(w => [w.id, w])),
  p: new Map(KW.planets.map((p, i) => [p.id, i])),
});
const word = id => kwi().w.get(id) || null;                   // {id, p, he, tr, en, emoji} or null
const planetIndex = id => { const i = kwi().p.get(id); return i === undefined ? -1 : i; };
const planetWords = id => KW.words.filter(w => w.p === id);   // in play order
const voiceLine = id => (Object.prototype.hasOwnProperty.call(KW.voice, id) ? KW.voice[id] : '');

/* DOM: $(id) inside the shadow root; el() is the only place an element is made (guard, 8.8) */
const $ = id => (ROOT ? ROOT.getElementById(id) : null);
const EL_TAGS = new Set(['div', 'span', 'button', 'p', 'h2', 'canvas', 'i']);
const EL_ATTR = /^(id|role|dir|lang|title|type|tabindex|disabled|aria-[a-z]+|data-[a-z][a-z0-9-]*)$/;
function el(t, props, kids) {
  const e = document.createElement(EL_TAGS.has(t) ? t : 'div');
  if (props) for (const k of Object.keys(props)) {
    const v = props[k];
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') e.className = String(v);
    else if (k === 'text') e.textContent = String(v);
    else if (k === 'style') e.style.cssText = String(v);
    else if (EL_ATTR.test(k)) e.setAttribute(k, v === true ? '' : String(v));
  }
  if (kids !== undefined && kids !== null) for (const c of [].concat(kids)) {
    if (c === null || c === undefined || c === false) continue;
    e.append(typeof c === 'object' ? c : String(c));
  }
  return e;
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* listeners: every one goes through ON, so OFFALL can take them all off (go() and twkUnmount) */
const LS = [];
function ON(t, type, fn, opts) {
  t.addEventListener(type, fn, opts);
  LS.push([t, type, fn, opts]);
  return fn;
}
function OFFALL() {
  while (LS.length) {
    const [t, type, fn, opts] = LS.pop();
    try { t.removeEventListener(type, fn, opts); } catch (e) { /* the element may be gone */ }
  }
}

/* timers: after() is the only setTimeout call site (guard, 8.8); the callback runs only if the same mount is still up */
const TM = new Set();
function after(fn, ms) {
  const mid = MID;
  const id = setTimeout(() => { TM.delete(id); if (mid !== MID || !ROOT) return; fn(); }, ms);
  TM.add(id);
  return id;
}
function clearAll() { TM.forEach(id => clearTimeout(id)); TM.clear(); }

/* report a caught error to the app (8.2 fail): it unmounts Kids and shows the shell's error state */
function fail(e) { try { if (API) API.fail(e); } catch (x) { /* the app's fail never throws; nothing more to do */ } }

/* mulberry32, the same as level_sim.js's rng(seed) */
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }


/* === 03-words.js === */
/* ---------- Kids: the word to read with every picture (notes/kids/SPEC-KIDS.md 2.12; DECISIONS XK4) ----------
   Every picture that means something to the child is shown with a word. picWord() is the one place it comes from:
     picWord('word', id)        a kid word's picture: its English meaning (KW's en, from kid-words.json), never the Hebrew;
                                PIC_SHORT holds the few that are two meanings, need no note, or do not name
                                what the picture shows (\ud83c\udfb2)
     picWord('sticker', emoji)  a sticker or a rare one
     picWord(kind, key)         a button, a HUD sign, a robot, a power-up (PIC_NAMES)
   Another language later is a change in this file (and the data it reads) only. A kind or key without a word gives ''.
   Sizes: picFs(room, hi, em) is the font size (px) at which the longest word is sure to stay on one line in `room` px:
   PIC_EM is the widest word shown ("watermelon") in em, in the widest fallback font; T-PW measures every word. */
const PIC_SHORT = { p054: 'orange', zc069: 'dice', c089: 'leg', v073: 'leopard', v102: 'Earth', c021: 'house', v067: 'dove', c076: 'cup' };
const PIC_STICKERS = {
  '\ud83d\ude80': 'spaceship', '\ud83d\udef8': 'UFO', '\ud83e\ude90': 'planet', '\ud83c\udf1f': 'star', '\u2604\ufe0f': 'comet', '\ud83d\udef0\ufe0f': 'satellite', '\ud83d\udd2d': 'telescope',
  '\ud83c\udf20': 'wish star', '\ud83c\udf0c': 'galaxy', '\ud83d\udc7d': 'alien', '\ud83e\uddd1\u200d\ud83d\ude80': 'astronaut', '\ud83d\udce1': 'antenna', '\ud83c\udf1e': 'sun', '\ud83c\udf1d': 'full moon',
  '\ud83c\udf1b': 'moon', '\ud83e\uddea': 'test tube', '\ud83e\uddf2': 'magnet', '\ud83d\udd0b': 'battery', '\ud83d\udd79\ufe0f': 'joystick', '\ud83c\udf9b\ufe0f': 'dials', '\ud83d\udcab': 'dizzy star',
  '\ud83e\udd84': 'unicorn', '\ud83d\udc8e': 'diamond', '\ud83d\udc51': 'crown',
};
/* the mini-games' own stickers (40-games.js), four a game; not among the 24 of 5.2 */
const PIC_GSTICKERS = { '\ud83c\udfaa': 'tent', '\ud83c\udfa1': 'big wheel', '\ud83c\udfa0': 'carousel', '\ud83c\udfb3': 'bowling', '\ud83d\ude81': 'helicopter', '\u26f5': 'sailboat', '\ud83d\ude82': 'engine', '\ud83d\udef6': 'canoe',
  '\ud83e\udd89': 'owl', '\ud83e\udd94': 'hedgehog', '\ud83d\udc19': 'octopus', '\ud83e\udd80': 'crab', '\ud83d\udc57': 'dress', '\ud83c\udf80': 'ribbon', '\ud83d\udc5b': 'purse', '\ud83d\udc52': 'sun hat' };
const PIC_NAMES = {
  ui: { back: 'Back', hear: 'Hear', sound: 'Sound', quiet: 'Quiet', locked: 'Locked', pause: 'Pause', tap: 'Tap', up: 'Upgrade', turn: 'Turn', games: 'Games', stickers: 'Stickers', slide: 'Slide', pop: 'Pop' },
  hud: { snacks: 'Snacks', energy: 'Energy', boss: 'Boss', jelly: 'Jelly', riders: 'Riders', pops: 'Pops', things: 'Things' },
  dress: { clothes: 'Clothes', colors: 'Colors', shoes: 'Shoes', hats: 'Hats', more: 'More' },
  robot: { bubble: 'Bubble', tickle: 'Tickle', lullaby: 'Lullaby' },
  reward: { star: 'star', stars: 'stars' },
  fx: { cloud: 'Giggles', puddle: 'Jelly', balloon: 'Balloon' },
};
const own = (o, k) => (o && Object.prototype.hasOwnProperty.call(o, k) ? o[k] : '');
function picWord(kind, key) {
  if (kind === 'word') { const w = word(key); return w ? own(PIC_SHORT, key) || w.en || '' : ''; }
  if (kind === 'sticker') return own(PIC_STICKERS, key) || own(PIC_GSTICKERS, key);
  return own(own(PIC_NAMES, kind) || null, key);
}

const PIC_EM = 5.8, PIC_MIN = 12;
const picFs = (room, hi, em) => Math.max(PIC_MIN, Math.min(hi, Math.floor(room / (em || PIC_EM))));
const PIC_FONT = fs => '600 ' + fs + 'px Fredoka,"Rubik",system-ui,sans-serif';   // the canvas's words, as --k-latin
/* the word inside a white picture tile of `box` px (>= 90; Meet, Play, calls): fs its size, h the strip at
   the tile's bottom it has for itself; drawPic keeps the emoji above it */
const picStrip = box => { const fs = picFs(box - 8, Math.max(20, Math.floor(box * 0.11))); return { fs, h: Math.round(fs * 1.2) + 8 }; };


/* === 05-audio.js === */
/* ---------- Kids audio (notes/kids/SPEC-KIDS.md 6, 8.4) ----------
   Kids never makes its own audio element or context (F6): every clip goes through api.say (the app's one shared
   element, played inside the tap that asked for it, before any await) and every effect through one master gain on
   the app's own context, api.ctx().

   AU.say(texts, slow)      api.say through Kids' own counter (6.3): resolves {ok, cut, mute}
                              ok    every clip played to its end
                              cut   Kids itself cut it off (a newer AU.say, an AU.stop, a new screen or an unmount)
                              mute  "no sound": api.audio() is false, or this say failed while it was still the newest
                                    one Kids started and no stop came after it; only then may a screen show the Hebrew
                                    and the transliteration in place of the voice (2.7, 6.7)
   AU.stop()                api.stop through the same counter
   AU.sayWord(w, slow)      the word alone (a word object of KW or its id); slow = 0.72x
   AU.sayFrame(frame, w)    a captain's line (6.4, by id), then the word, back to back; a frame with no clip is
                              skipped while the sound works (6.7: a stale manifest without the kids pack)
   AU.sayLine(id)           a captain's line alone (hello, safe, again, sticker, ...)
   AU.praise()              the next praise line id: well -> great -> excellent -> well ..., from a random start at
                              each mount, never the same twice in a row (6.4)
   FX.play(name)            one synthesized effect of 6.6 through the master gain; skipped when the effects switch is
                              off or the context is not running (6.7); at most 6 effect voices at once: with 6 still
                              sounding, the oldest is cut (its gain falls to silence in 12 ms, its oscillators stop)
                              and the new one plays, so a tap, right or wrong is never silent under a long effect
   FX.on / FX.set(on)       the effects switch (a device setting: api.prefs / api.setPrefs, 9.3)
   Ducking (6.6): while an AU.say is pending the master gain ramps to 0.3 in 50 ms; when the newest one settles (a newer
   say settles the older ones at once, 6.3) or AU.stop is called, back to 1 in 150 ms. */

const PRAISE = ['well', 'great', 'excellent'];
let PRAISE_I = 0;
let SAY_N = 0;       // every AU.say Kids starts gets the next number
let STOP_N = 0;      // + 1 at every AU.stop

const AU = {
  say(texts, slow) {
    const t = [].concat(texts || []).filter(x => typeof x === 'string' && x).map(String);
    const n = ++SAY_N, stops = STOP_N, mid = MID;
    let p;
    try { p = API.say(t, !!slow); } catch (e) { p = Promise.resolve(false); }     // the clip starts here, inside the tap
    FX.duck();
    return Promise.resolve(p).then(v => v === true, () => false).then(ok => {
      if (mid !== MID) return { ok: false, cut: true, mute: false };
      if (n === SAY_N) FX.unduck();                                 // the newest say settled: nothing of Kids is talking
      let audio = false;
      try { audio = !!API.audio(); } catch (e) { audio = false; }
      const cut = !ok && (n !== SAY_N || stops !== STOP_N);
      return { ok, cut: cut && audio, mute: !audio || (!ok && !cut) };
    });
  },
  stop() {
    STOP_N++;
    try { if (API) API.stop(); } catch (e) { /* the app's stop never throws */ }
    FX.unduck();
  },
  sayWord(w, slow) {
    const x = typeof w === 'string' ? word(w) : w;
    return AU.say(x ? [x.he] : [], slow);
  },
  sayFrame(frame, w) {
    const x = typeof w === 'string' ? word(w) : w, f = voiceLine(frame);
    const t = [];
    if (f && AU.hasClip(f)) t.push(f);
    if (x) t.push(x.he);
    return AU.say(t, false);                                        // frames are never slow (6.3)
  },
  sayLine(id) { const f = voiceLine(id); return AU.say(f ? [f] : [], false); },
  /* a text has a clip unless the sound works and the app knows no clip for it (api.ms is 0 only without a clip) */
  hasClip(text) {
    try { return !API.audio() || API.ms(text, false) > 0; } catch (e) { return true; }
  },
  ms(text, slow) { try { return Math.max(0, +API.ms(text, !!slow) || 0); } catch (e) { return 0; } },
  praise() { const id = PRAISE[PRAISE_I % 3]; PRAISE_I = (PRAISE_I + 1) % 3; return id; },
};

/* 6.6 recipes: [type, f0, f1, start offset s, duration s]; f1 is 0 (steady), a frequency reached at the end, or a list of
   [frequency, s after the start] glides; a peak gain per effect (all <= 0.12) */
const FX_RECIPES = {
  tap: [0.05, [['sine', 520, 0, 0, 0.04]]],
  pop: [0.06, [['sine', 900, 1400, 0, 0.06]]],
  tickle: [0.04, [['triangle', 1200, 0, 0, 0.04], ['triangle', 1500, 0, 0.04, 0.04], ['triangle', 1800, 0, 0.08, 0.04]]],
  hum: [0.04, [['sine', 392, 440, 0, 0.25]]],
  giggle: [0.07, [700, 880, 760, 990].map((f, i) => ['triangle', f, 0, i * 0.07, 0.06])],
  grab: [0.08, [['sine', 300, 180, 0, 0.12]]],
  place: [0.08, [['triangle', 440, 620, 0, 0.08]]],
  up: [0.09, [523, 659, 784].map((f, i) => ['triangle', f, 0, i * 0.07, 0.1])],
  right: [0.1, [['triangle', 660, 0, 0, 0.12], ['triangle', 990, 0, 0.08, 0.12]]],
  wrong: [0.05, [['sine', 330, 260, 0, 0.18]]],
  star: [0.04, [['square', 1175, 0, 0, 0.15], ['square', 1568, 0, 0.06, 0.15]]],
  wave: [0.08, [['triangle', 400, 1200, 0, 0.5]]],
  boss: [0.08, [['triangle', 220, [[440, 0.2], [330, 0.4]], 0, 0.4]]],
  win: [0.1, [523, 659, 784, 1047, 1319].map((f, i) => ['triangle', f, 0, i * 0.085, i === 4 ? 0.5 : 0.16])],
  party: [0.04, [392, 330, 392, 330, 523].map((f, i) => ['square', f, 0, i * 0.12, 0.1])],
  dance: [0.08, [].concat(...[0, 1, 2, 3].map(r => [784, 988, 1175, 988, 1319, 1175, 1568].map((f, i) => ['triangle', f, 0, r * 0.7 + i * 0.1, 0.09])),
    [['triangle', 1568, 0, 2.8, 0.2]])],
};
const FX_MAX = 6;    // effect voices at once (6.6)

const FX = {
  on: true,
  c: null,           // the app's context (api.ctx()), for this mount
  g: null,           // Kids' master gain on it
  live: [],          // the effects still sounding, oldest first: {end (context seconds), o: oscillators, v: their gains}
  init() {
    FX.off();
    PRAISE_I = Math.floor(Math.random() * 3);
    try { const p = API.prefs(); FX.on = !(p && p.fx === false); } catch (e) { FX.on = true; }
    try {
      const c = API.ctx();
      if (c && typeof c.createGain === 'function') {
        const g = c.createGain();
        g.gain.value = 1;
        g.connect(c.destination);
        FX.c = c; FX.g = g;
      }
    } catch (e) { FX.c = null; FX.g = null; }
  },
  off() {                                         // disconnect the master gain; never suspend or close the context
    if (FX.g) { try { FX.g.disconnect(); } catch (e) { /* already disconnected */ } }
    FX.g = null; FX.c = null; FX.live = [];
  },
  set(on) {
    FX.on = !!on;
    try { API.setPrefs({ fx: FX.on }); } catch (e) { /* the app's setPrefs never throws */ }
  },
  play(name) {
    const r = FX_RECIPES[name], c = FX.c, g = FX.g;
    if (!r || !FX.on || !c || !g || c.state !== 'running') return false;
    const now = c.currentTime;
    FX.live = FX.live.filter(x => x.end > now);
    while (FX.live.length >= FX_MAX) FX.cut(FX.live.shift(), now);   // 6.6: older ones are skipped, never the new one
    const t = now + 0.01, peak = Math.min(0.12, r[0]);
    const me = { end: t, o: [], v: [] };
    try {
      for (const [type, f0, f1, at, d] of r[1]) {
        const o = c.createOscillator(), v = c.createGain(), s = t + at;
        o.type = type;
        o.frequency.setValueAtTime(f0, s);
        if (Array.isArray(f1)) for (const [f, dt] of f1) o.frequency.exponentialRampToValueAtTime(f, s + dt);
        else if (f1) o.frequency.exponentialRampToValueAtTime(f1, s + d);
        v.gain.setValueAtTime(0.0001, s);
        v.gain.exponentialRampToValueAtTime(peak, s + 0.012);
        v.gain.exponentialRampToValueAtTime(0.0001, s + d);
        o.connect(v); v.connect(g);
        o.start(s); o.stop(s + d + 0.02);
        me.o.push(o); me.v.push(v);
        me.end = Math.max(me.end, s + d + 0.02);
      }
    } catch (e) { FX.cut(me, now); return false; }
    FX.live.push(me);
    return true;
  },
  cut(x, now) {                                   // silence one effect now: a 12 ms fade, then its oscillators stop
    for (const v of x.v) {
      try {
        v.gain.cancelScheduledValues(now);
        v.gain.setValueAtTime(Math.max(0.0001, v.gain.value), now);
        v.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);
      } catch (e) { /* a closed context: nothing sounds */ }
    }
    for (const o of x.o) { try { o.stop(now + 0.015); } catch (e) { /* an older engine refusing a second stop: its gain is silent already */ } }
  },
  ramp(to, s) {
    const c = FX.c, g = FX.g;
    if (!c || !g) return;
    try {
      const now = c.currentTime;
      g.gain.cancelScheduledValues(now);
      g.gain.setValueAtTime(g.gain.value, now);
      g.gain.linearRampToValueAtTime(to, now + s);
    } catch (e) { /* a closed context: nothing to duck */ }
  },
  duck() { FX.ramp(0.3, 0.05); },
  unduck() { FX.ramp(1, 0.15); },
};
/* === 10-state.js === */
/* ---------- Kids state (notes/kids/SPEC-KIDS.md 3.1-3.5, 4.9, 5, 9.1) ----------
   ST is the module's view of KDS, the Kids record (9.1), for known ids only: words of KW with [stars 0-3, day], planets
   of KW with [steps done 0-2g, best level stars 0-3], 24 stickers (0/1), the flags t1, o1 (0/1) and h (a day). Anything
   else the record holds is not read. The record only grows (9.2), so the view only grows too: every mutator writes the
   part that changed through api.put (the app merges it, saves it and sends it to the cloud) and merges the same part
   into the view, element by element, the larger value winning, as the app's merge does.

   Reading                    Writing (each returns what it did)
   ST.entry(id) [s, day]|null ST.meet(id)        3.2: a word with no entry gets [0, today]; one with an entry is never
   ST.stars(id) 0-3                                 written (a write would move its day forward, 9.2). true if written
   ST.met(id)                 ST.right(id)       3.4: a right first tap. 0 -> [1, today]; 1-2 on a new day -> s + 1;
   ST.due(id) / ST.dueDay(id)                       3 on a new day -> [3, today] (its day refreshed); the same day ->
   ST.step(pid), ST.best(pid)                       nothing. A day in the future counts as a new day. Returns the stars
   ST.won(pid)                                      the word earned (1-3), or 0 when the tap earned none
   ST.groups(pid) g (3.1)     ST.stepDone(pid, n)  the planet's steps done = n, if larger (3.2 Meet, 2.7 Play)
   ST.sticker(i), ST.flag(k)  ST.win(pid, stars)  4.9: best = max(best, stars); the first win gives the planet's
   ST.nextRare() 21-23 | -1                         sticker (5.2). Returns {first, sticker} (sticker: an index or -1)
   ST.raw() a copy of the view ST.giveSticker(i), ST.setFlag(k, v), ST.hello() (f.h = today, 2.4)
   ST.game(id) [rounds, best]  ST.gameDone(id, stars)  a mini-game's round played to its end (40-games.js): rounds + 1,
                                                     best = max(best, stars). Nothing else of the record changes
   Days are read, never rewritten (9.1): a stored day that is not today is a new day; a day in the future is due (3.5).
   onState(kds): a cloud read changed the record while mounted; the view takes in what grew and the open screen's
   state() handler (if any) redraws. */

const GAP = [0, 1, 2, 7];          // days until a word with s stars is due again (3.5); learn_sim.js's defaults
const FIRST_DUE = 3;               // due words at the start of every game (3.3)
const GAME_LEN = 6;                // questions of a Play or "Find it" after the due words (3.3)
const N_STICKERS = 24;             // 21 planet stickers, then 3 rare ones (5.2)
const GAME_ROUNDS_MAX = 9999;      // a mini-game's counted rounds (40-games.js)
const FLAGS = { t1: 1, o1: 1, h: 1e15 };   // each flag's largest value: t1 and o1 are 0/1, h is a day

const isNum = x => typeof x === 'number' && isFinite(x) && x >= 0 && x <= 1e15;
const clampInt = (x, hi) => (isNum(x) ? Math.min(hi, Math.floor(x)) : 0);
const today = () => { try { const d = API ? API.today() : 0; return isNum(d) ? Math.floor(d) : 0; } catch (e) { return 0; } };
const groupCount = pid => Math.ceil(planetWords(pid).length / 4);

function stView(kds) {
  const r = kds && typeof kds === 'object' && !Array.isArray(kds) ? kds : {};
  const own = (o, k) => !!o && typeof o === 'object' && !Array.isArray(o) && Object.prototype.hasOwnProperty.call(o, k);
  const v = { v: 1, e: clampInt(r.e, 1e15), w: {}, p: {}, s: [], f: {}, g: {}, t: clampInt(r.t, 1e15) };
  for (const w of KW.words) {
    if (!own(r.w, w.id) || !Array.isArray(r.w[w.id])) continue;
    const a = r.w[w.id];
    v.w[w.id] = [clampInt(a[0], 3), clampInt(a[1], 1e15)];
  }
  for (const p of KW.planets) {
    if (!own(r.p, p.id) || !Array.isArray(r.p[p.id])) continue;
    const a = r.p[p.id];
    v.p[p.id] = [clampInt(a[0], 2 * groupCount(p.id)), clampInt(a[1], 3)];
  }
  for (const x of GAMES) {                             // the mini-games: id -> [rounds played to the end, best stars 0-3]
    if (own(r.g, x.id) && Array.isArray(r.g[x.id])) v.g[x.id] = [clampInt(r.g[x.id][0], GAME_ROUNDS_MAX), clampInt(r.g[x.id][1], 3)];
  }
  for (let i = 0; i < N_STICKERS; i++) v.s.push(Array.isArray(r.s) && isNum(r.s[i]) && r.s[i] >= 1 ? 1 : 0);
  for (const k of Object.keys(FLAGS)) v.f[k] = own(r.f, k) ? clampInt(r.f[k], FLAGS[k]) : 0;
  return v;
}

/* the larger of two views, element by element (9.2's rule, on known ids only) */
function stGrow(a, b) {
  const o = stView(a);
  const n = stView(b);
  const mx = (x, y) => (x ? (y ? x.map((v, i) => Math.max(v, y[i])) : x.slice()) : y ? y.slice() : null);
  for (const k of Object.keys(n.w)) o.w[k] = mx(o.w[k], n.w[k]);
  for (const k of Object.keys(n.p)) o.p[k] = mx(o.p[k], n.p[k]);
  for (const k of Object.keys(n.g)) o.g[k] = mx(o.g[k], n.g[k]);
  o.s = o.s.map((v, i) => Math.max(v, n.s[i]));
  for (const k of Object.keys(FLAGS)) o.f[k] = Math.max(o.f[k], n.f[k]);
  o.e = Math.max(o.e, n.e); o.t = Math.max(o.t, n.t);
  return o;
}

let SV = { v: 1, e: 0, w: {}, p: {}, s: Array(N_STICKERS).fill(0), f: { t1: 0, o1: 0, h: 0 }, g: {}, t: 0 };   // = stView(null), written out: no KW at load

/* write a part: to the app (api.put merges and saves it) and into the view */
function stPut(part) {
  SV = stGrow(SV, part);
  try { API.put(part); } catch (e) { fail(e); }
}

const ST = {
  load(kds) { SV = stView(kds); },
  raw() { return JSON.parse(JSON.stringify(SV)); },
  entry(id) { const a = SV.w[id]; return a ? a.slice() : null; },
  met(id) { return !!SV.w[id]; },
  stars(id) { const a = SV.w[id]; return a ? a[0] : 0; },
  dueDay(id) { const a = SV.w[id]; return a ? a[1] + GAP[a[0]] : Infinity; },
  due(id) {                                            // 3.5: a met word whose day is in the future, or day + GAP <= today
    const a = SV.w[id];
    if (!a) return false;
    const d = today();
    return a[1] > d || a[1] + GAP[a[0]] <= d;
  },
  step(pid) { const a = SV.p[pid]; return a ? a[0] : 0; },
  best(pid) { const a = SV.p[pid]; return a ? a[1] : 0; },
  won(pid) { return ST.best(pid) >= 1; },
  groups(pid) { return groupCount(pid); },
  sticker(i) { return SV.s[i] ? 1 : 0; },
  flag(k) { return Object.prototype.hasOwnProperty.call(FLAGS, k) ? SV.f[k] : 0; },
  nextRare() { for (let i = 21; i < N_STICKERS; i++) if (!SV.s[i]) return i; return -1; },

  meet(id) {
    if (!word(id) || SV.w[id]) return false;
    stPut({ w: { [id]: [0, today()] } });
    return true;
  },
  right(id) {
    if (!word(id)) return 0;
    const a = SV.w[id], d = today();
    if (!a) { stPut({ w: { [id]: [1, d] } }); return 1; }          // a word asked before it was met (never in 3.3's flow)
    const [s, day] = a;
    if (s === 0) { stPut({ w: { [id]: [1, d] } }); return 1; }
    if (day === d) return 0;                                         // the same day: no change
    if (s < 3) { stPut({ w: { [id]: [s + 1, d] } }); return s + 1; }
    stPut({ w: { [id]: [3, d] } });                                  // 3 on a new day: the day is refreshed, no new star
    return 0;
  },
  stepDone(pid, n) {
    if (planetIndex(pid) < 0) return false;
    const k = clampInt(n, 2 * groupCount(pid));
    if (k <= ST.step(pid)) return false;
    stPut({ p: { [pid]: [k, ST.best(pid)] } });
    return true;
  },
  win(pid, stars) {
    const pi = planetIndex(pid), n = clampInt(stars, 3);
    if (pi < 0 || n < 1) return { first: false, sticker: -1 };
    const first = !ST.won(pid);
    const part = {};
    if (n > ST.best(pid)) part.p = { [pid]: [ST.step(pid), n] };
    let sticker = -1;
    if (first && pi < 21 && !SV.s[pi]) { sticker = pi; part.s = stickerPart(pi); }
    if (part.p || part.s) stPut(part);
    return { first, sticker };
  },
  giveSticker(i) {
    if (!(i >= 0 && i < N_STICKERS) || SV.s[i]) return false;
    stPut({ s: stickerPart(i) });
    return true;
  },
  game(id) { const a = SV.g[id]; return a ? a.slice() : [0, 0]; },
  gameDone(id, stars) {
    if (!GAMES.some(x => x.id === id)) return false;
    const [n, best] = ST.game(id);
    stPut({ g: { [id]: [Math.min(GAME_ROUNDS_MAX, n + 1), Math.max(best, clampInt(stars, 3))] } });
    return true;
  },
  setFlag(k, v) {
    if (!Object.prototype.hasOwnProperty.call(FLAGS, k)) return false;
    const n = clampInt(v, FLAGS[k]);
    if (n <= SV.f[k]) return false;
    stPut({ f: { [k]: n } });
    return true;
  },
  hello() {                                            // the first Star Map of a day (2.4, 9.1): true once a day
    const d = today();
    if (SV.f.h === d) return false;
    stPut({ f: { h: d } });
    return true;
  },
};
function stickerPart(i) { const s = []; for (let j = 0; j < N_STICKERS; j++) s.push(j === i ? 1 : 0); return s; }

function onState(kds) {
  SV = stGrow(SV, kds);
  const h = CUR && CUR.h;
  if (h && h.state) { try { h.state(); } catch (e) { fail(e); } }
}


/* === 20-ui.js === */
/* ---------- Kids screens: the router and the shared pieces (notes/kids/SPEC-KIDS.md 2.4-2.11, 7.3, 8.4) ----------
   go(name, args) leaves the current screen and opens another. Each screen file registers itself:
     SCREENS.map = (box, args) => handlers or nothing
   box is the screen's empty <div class="kd-scr">; handlers is an object with any of
     key(key) -> boolean      the 8.5 key handler: true = used (the app then calls preventDefault)
     hide()                   the page was hidden (8.2 'hide')
     resize()                 the #kd box changed size
     state()                  a cloud read changed the record (10-state.js onState); redraw what shows it
     leave()                  the screen is about to go
   Leaving a screen: api.stop() first (AU.stop), every <canvas> of the old screen set to 0 x 0 (2.11: Safari's canvas
   memory), the frame loop stopped, its listeners (ON) and timers (after) dropped; then the new screen renders.

   Shared pieces (UI.*), each an element made with el() and its listeners through ON (so go() takes them off):
     UI.btn(label, onTap, o)       a button: o.cls, o.aria, o.main (the yellow primary), o.unlock (api.unlock() as the
                                   first line of the click, 6.2: every tap that starts a game or a level), o.sound
                                   (false: no tap effect); every button plays the 'tap' effect (6.6)
     UI.back(onTap)                the 44 px "\u2b05" with its word (aria-label "Back", S44)
     UI.word(text, fs)             the word to read with a picture (03-words.js picWord), fs px, one line (2.12)
     UI.top(left, mid, right)      the 64 px top bar
     UI.pic(emoji, box, shape)     a word picture: a <canvas> on its white tile ('tile' or 'disc'), 2.11
     UI.tile(emoji, box, text)     [the picture, its word]: a white tile with the word in a strip at its bottom, the emoji
                                   above it (2.12); for a button of box x box px (kd-picb)
     UI.retile(e, emoji, box)      the same tile drawn again at another size
     UI.he(text)                   the Hebrew, Frank Ruhl Libre 700, rtl, with niqqud (S30)
     UI.tr(tr)                     the transliteration: lower case, hyphens kept, the syllable in capitals set in bold;
                                   a part with no hyphen is one syllable and never bold (D14)
     UI.speaker(o)                 the speaker: o.size (56 / 72 / 96), o.aria ("Hear it", "Hear it again"), o.say(slow):
                                   called inside the click, before any await (F6); a second tap within 4 s is slow
                                   (0.72x), the next one normal again; UI.loading(spk, promise) spins its ring until the
                                   promise settles (6.5)
     UI.captain(size)              the captain's face (32-draw.js) with a mouth that moves for ms: cap.talk(ms)
     UI.card(kids, cls)            a panel card (slides up; fades with reduced motion)
     UI.stars(n)                   3 small stars, n filled (\u2605 / \u2606, S29)
     UI.dots(n, done, cur)         progress dots
     UI.wordCard(w, o)             the word as Meet shows it (2.6): its picture (o.box), the Hebrew, the transliteration
                                   and a speaker; a tap on the picture or the speaker plays the word
     UI.anim(e, name)              a one-shot animation class: bounce, wiggle, shake, pop (reduced motion: a soft flash
                                   or a ring, 2.11's table, in the CSS)
     UI.reduced()                  prefers-reduced-motion */
const SCREENS = {};
let CUR = null;      // {name, args, h}: the open screen and its handlers
let GEN = 0;         // screen generation: + 1 at every go(), so a screen's async continuation can tell it was left

function go(name, args) {
  if (!ROOT) return;
  const kd = $('kd');
  if (!kd) return;
  AU.stop();
  const old = CUR;
  CUR = null;
  GEN++;
  if (old && old.h && old.h.leave) { try { old.h.leave(); } catch (e) { fail(e); } }
  cancelAnimationFrame(RAF); RAF = 0;
  OFFALL(); clearAll();
  for (const c of kd.querySelectorAll('canvas')) { c.width = 0; c.height = 0; }
  kd.textContent = '';
  const box = el('div', { class: 'kd-scr', 'data-screen': name });
  kd.append(box);
  const show = Object.prototype.hasOwnProperty.call(SCREENS, name) ? SCREENS[name] : null;
  CUR = { name, args: args || {}, h: null };
  if (!show) return;
  try {
    const h = show(box, CUR.args);
    if (CUR && CUR.name === name) CUR.h = h && typeof h === 'object' ? h : null;
  } catch (e) { fail(e); }
}

/* the module's handlers for api.on (8.2) */
function onKey(k) {
  if (!k || k.repeat) return false;
  const h = CUR && CUR.h;
  if (!h || !h.key) return false;
  try { return !!h.key(String(k.key)); } catch (e) { fail(e); return false; }
}
function onHide() {
  AU.stop();
  const h = CUR && CUR.h;
  if (h && h.hide) { try { h.hide(); } catch (e) { fail(e); } }
}
function onResize() {
  const h = CUR && CUR.h;
  if (h && h.resize) { try { h.resize(); } catch (e) { fail(e); } }
}

/* ---------- shared pieces ---------- */
const UI = {
  reduced() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  },
  btn(label, onTap, o) {
    o = o || {};
    const b = el('button', { type: 'button', class: 'kd-b' + (o.main ? ' kd-main' : '') + (o.cls ? ' ' + o.cls : ''), 'aria-label': o.aria || null }, label);
    ON(b, 'click', e => {
      if (o.unlock) { try { API.unlock(); } catch (x) { /* the app's unlock never throws */ } }
      if (o.sound !== false) FX.play('tap');
      if (onTap) { try { onTap(e); } catch (x) { fail(x); } }
    });
    return b;
  },
  back(onTap) { return UI.btn([el('span', { class: 'kd-ic' }, '\u2b05'), UI.word(picWord('ui', 'back'), 13)], onTap, { cls: 'kd-back', aria: 'Back' }); },
  word(text, fs) {
    const s = el('span', { class: 'kd-pw' }, text);
    s.style.fontSize = fs + 'px';
    return s;
  },
  top(left, mid, right) {
    return el('div', { class: 'kd-top' }, [el('div', { class: 'kd-top-l' }, left || null), el('div', { class: 'kd-top-m' }, mid || null), el('div', { class: 'kd-top-r' }, right || null)]);
  },
  pic(emoji, box, shape) {
    const cv = el('canvas', { class: 'kd-pic' + (shape === 'disc' ? ' kd-disc' : ''), 'aria-hidden': 'true' });
    drawPic(cv, emoji, box, shape);
    return cv;
  },
  tile(emoji, box, text) {
    const cv = el('canvas', { class: 'kd-pic', 'aria-hidden': 'true' });
    drawPic(cv, emoji, box, 'tile', text ? picStrip(box).h : 0);
    return [cv, text ? UI.word(text, picStrip(box).fs) : null];
  },
  retile(e, emoji, box) {
    const cv = e.querySelector('canvas'), w = e.querySelector('.kd-pw');
    if (cv) drawPic(cv, emoji, box, 'tile', w ? picStrip(box).h : 0);
    if (w) w.style.fontSize = picStrip(box).fs + 'px';
    e.style.width = box + 'px'; e.style.height = box + 'px';
  },
  he(text) { return el('p', { class: 'kd-he kd-word', dir: 'rtl', lang: 'he' }, text); },
  trParts(tr) {                       // D14: [[text, bold], ...]
    const out = [];
    String(tr || '').split(/(\s+)/).forEach(tok => {
      if (!tok) return;
      if (/^\s+$/.test(tok) || tok.indexOf('-') < 0) { out.push([tok.toLowerCase(), false]); return; }
      tok.split(/(-)/).forEach(part => {
        if (!part) return;
        out.push([part.toLowerCase(), part !== '-' && /[A-Z]/.test(part)]);
      });
    });
    const merged = [];                  // neighbours of the same weight in one text run
    for (const [t, b] of out) { const m = merged[merged.length - 1]; if (m && m[1] === b) m[0] += t; else merged.push([t, b]); }
    return merged;
  },
  tr(tr) {
    return el('p', { class: 'kd-tr', dir: 'ltr', lang: 'he-Latn' }, UI.trParts(tr).map(([t, b]) => (b ? el('span', { class: 'kd-st' }, t) : t)));
  },
  speaker(o) {
    o = o || {};
    const size = o.size || 72;
    let last = 0;
    const b = el('button', { type: 'button', class: 'kd-b kd-spk', 'aria-label': o.aria || 'Hear it' }, [el('span', { class: 'kd-spk-i', 'aria-hidden': 'true' }, '\ud83d\udd0a'), UI.word(picWord('ui', 'hear'), size >= 72 ? 16 : 13), el('i', { class: 'kd-ring', 'aria-hidden': 'true' })]);
    b.style.width = size + 'px'; b.style.height = size + 'px'; b.style.fontSize = Math.round(size * 0.36) + 'px';
    ON(b, 'click', () => {
      const now = Date.now(), slow = !!last && now - last < 4000;
      last = slow ? 0 : now;
      try { if (o.say) o.say(slow); } catch (x) { fail(x); }      // the clip starts inside the tap (F6)
      UI.anim(b, 'pop');
    });
    return b;
  },
  loading(spk, p) {
    const gen = GEN, mid = MID;
    spk.classList.add('kd-load');
    const done = () => { if (gen === GEN && mid === MID) spk.classList.remove('kd-load'); };
    Promise.resolve(p).then(done, done);
    return p;
  },
  captain(size) {
    size = size || 56;
    const cv = el('canvas', { 'aria-hidden': 'true' });
    drawCaptain(cv, size);
    const m = el('i', { class: 'kd-cap-m' });
    const box = el('div', { class: 'kd-cap', 'aria-hidden': 'true' }, [cv, m]);
    box.style.width = size + 'px'; box.style.height = size + 'px';
    let n = 0;
    box.talk = ms => {                  // the mouth moves for ms (api.ms of the clips), then stops; a newer talk wins
      const me = ++n;
      box.classList.add('kd-talk');
      after(() => { if (me === n) box.classList.remove('kd-talk'); }, Math.max(200, +ms || 0));
    };
    box.hush = () => { n++; box.classList.remove('kd-talk'); };
    return box;
  },
  card(kids, cls) { return el('div', { class: 'kd-card' + (cls ? ' ' + cls : '') }, kids); },
  stars(n) {
    const k = Math.max(0, Math.min(3, n | 0));
    return el('span', { class: 'kd-stars', 'aria-hidden': 'true' }, [0, 1, 2].map(i => el('i', { class: i < k ? 'on' : '' }, i < k ? '\u2605' : '\u2606')));
  },
  dots(n, done, cur) {
    const d = el('div', { class: 'kd-dots', 'aria-hidden': 'true' });
    for (let i = 0; i < n; i++) d.append(el('i', { class: i < done ? 'on' : i === cur ? 'cur' : '' }));
    return d;
  },
  wordCard(w, o) {
    o = o || {};
    const x = typeof w === 'string' ? word(w) : w;
    if (!x) return el('div', { class: 'kd-wcard' });
    const box = o.box || 150;
    const play = slow => AU.sayWord(x, slow);
    const spk = UI.speaker({ size: o.speaker || 72, aria: 'Hear it', say: o.say || play });
    const picture = UI.btn(UI.tile(x.emoji, box, box >= 90 ? picWord('word', x.id) : ''), () => { (o.say || play)(false); UI.anim(picture, 'bounce'); }, { cls: 'kd-picb', aria: 'Hear it', sound: false });
    picture.style.width = box + 'px'; picture.style.height = box + 'px';
    const card = el('div', { class: 'kd-wcard', 'data-word': x.id }, [picture, UI.he(x.he), UI.tr(x.tr), spk]);
    card.speaker = spk; card.picture = picture;
    return card;
  },
  anim(e, name) {
    if (!e || !e.classList) return;
    const c = 'kd-a-' + name;
    e.classList.remove(c);
    void e.offsetWidth;                 // restart the animation
    e.classList.add(c);
    after(() => e.classList.remove(c), name === 'shake' ? 500 : 650);
  },
};


/* === 21-map.js === */
/* ---------- Kids screen: the Star Map (notes/kids/SPEC-KIDS.md 1.1, 1.3, 2.4, 3.5) ----------
   go('map') opens it (twkMount does, and every "Map" button). Top bar: "\ud83d\udcd2 Stickers" (left), the effects switch
   "\ud83d\udd0a" / "\ud83d\udd07" (aria-label "Sound effects on" / "Sound effects off"), "Grown-ups" (right, 44 px tall: api.gate()).
   Under it a 3-column grid of the 21 planets in play order, scrolling. Each planet: a code-drawn circle (min(88,
   column - 8) px) with its icon on a light disc (the outlined sprite of 2.11), its one-word name (16 px Fredoka 600)
   and 3 small stars (the level's best). A locked planet: a grey circle, \ud83d\udd12 for the icon, the name in grey, the word
   "Locked" where an open one has its stars (2.12),
   aria-label "Locked"; a tap wiggles it ('tap' sound) and does nothing more. An open planet's aria-label is its name;
   a tap opens it (go('planet', {pid})).
   The next planet (the first open one whose level is not won) glows, with a bouncing \ud83d\udc47 above it; once all 21 levels
   are won the \ud83d\udc47 points at the won planet with the most due words (ties the lower). Each time the map opens it scrolls
   that planet to the middle of the scroll box (at once with reduced motion). The review ring: the won planet with the
   most due words, if any has one (ties the lower), pulses softly, with no hand and no count (3.5).
   The first Star Map of a day (ST.hello(), flag f.h): the captain pops up in the corner and says the hello line.
   Entering the map preloads the captain's lines, then the words of the planet that glows (api.preload loads in this order).
   Over the planets, always in sight and open from the start: "\ud83d\udc57 Dress-up" (44-dress.js) and under it "\ud83c\udfce\ufe0f Words on Wheels" with its
   Hebrew name (XK15), the racing game. The app has that game, not Kids: api.race() lays it over Kids and brings the map back after it.
   A page of the app from before it has no api.race: then there is no such button.
   With more than one player in the app, the name of the one who plays stands over the planets (XK14). */

/* the planet the map points at, and the review planet (2.4, 3.5): indexes into KW.planets, or -1 */
function mapMarks() {
  const n = KW.planets.length;
  let next = -1, review = -1, most = 0;
  for (let i = 0; i < n; i++) {
    const pid = KW.planets[i].id;
    if (next < 0 && planetOpen(i) && !ST.won(pid)) next = i;
    if (ST.won(pid)) { const d = dueCount(pid); if (d > most) { most = d; review = i; } }
  }
  if (next < 0) {                                   // all 21 won: the hand goes to the review planet (ties the lower)
    next = review >= 0 ? review : 0;
  }
  return { next, review };
}

const raceButton = () => typeof API.race !== 'function' ? null : UI.btn([el('span', { class: 'kd-ic' }, '\ud83c\udfce\ufe0f'),
  el('span', { class: 'kd-race-t' }, [el('span', { class: 'kd-pw' }, 'Words on Wheels'), el('span', { class: 'kd-he', lang: 'he', dir: 'rtl' }, '\u05de\u05b4\u05dc\u05b4\u05bc\u05d9\u05dd \u05e2\u05b7\u05dc \u05d2\u05b7\u05bc\u05dc\u05b0\u05d2\u05b7\u05bc\u05dc\u05b4\u05bc\u05d9\u05dd')])],
() => { API.race(); }, { cls: 'kd-race', aria: 'Words on Wheels' });

SCREENS.map = box => {
  const reduced = UI.reduced();
  const fxBtn = UI.btn('', () => { FX.set(!FX.on); fxShow(); }, { cls: 'kd-fx', sound: true });
  const fxShow = () => { fxBtn.textContent = ''; fxBtn.append(el('span', { class: 'kd-ic' }, FX.on ? '\ud83d\udd0a' : '\ud83d\udd07'), UI.word(picWord('ui', FX.on ? 'sound' : 'quiet'), 13)); fxBtn.setAttribute('aria-label', FX.on ? 'Sound effects on' : 'Sound effects off'); };
  fxShow();
  const games = gamesOpen();                         // the mini-games' way in (40-games.js): only once they are open
  /* with the games button there are four on the bar: \ud83d\udcd2 and \ud83c\udfae then stand over their words, so all fit at 320 px */
  const over = (e, key) => [el('span', { class: 'kd-ic' }, e), ' ', UI.word(picWord('ui', key), 13)];
  const stickers = UI.btn(games ? over('\ud83d\udcd2', 'stickers') : '\ud83d\udcd2 Stickers', () => go('stickers'), { cls: 'kd-stk' + (games ? ' kd-over' : '') });
  const gamesBtn = games ? UI.btn(over('\ud83c\udfae', 'games'), () => go('games'), { cls: 'kd-games kd-over' + (gamesNew() ? ' kd-new' : '') }) : null;
  const grown = UI.btn('Grown-ups', () => { try { Promise.resolve(API.gate()).then(() => {}, () => {}); } catch (e) { /* the app's gate never throws */ } }, { cls: 'kd-grown' });
  const grid = el('div', { class: 'kd-planets' });
  const body = el('div', { class: 'kd-body kd-map-body' }, [NAME ? el('p', { class: 'kd-who', dir: 'auto' }, NAME) : null, grid]);   // whose stars these are: a phone goes from hand to hand
  const race = raceButton();
  box.append(UI.top([stickers, gamesBtn, fxBtn], null, grown), el('div', { class: 'kd-map-go' + (race ? ' kd-two' : '') }, [drMapButton(), race]), body);

  const draw = () => {
    for (const c of grid.querySelectorAll('canvas')) { c.width = 0; c.height = 0; }
    grid.textContent = '';
    const colW = (Math.min(box.clientWidth || 390, 540) - 56) / 3;
    const D = Math.max(56, Math.min(88, Math.floor(colW - 8)));
    const disc = Math.round(D * 0.7);
    const { next, review } = mapMarks();
    KW.planets.forEach((p, i) => {
      const open = planetOpen(i);
      const circle = el('span', { class: 'kd-pl-c' }, UI.pic(open ? p.icon : '\ud83d\udd12', disc, 'disc'));
      circle.style.width = D + 'px'; circle.style.height = D + 'px';
      if (open) circle.style.background = PLANET_COLORS[i % PLANET_COLORS.length];
      const kids = [circle, el('span', { class: 'kd-pl-n' }, p.label), open ? UI.stars(ST.best(p.id)) : UI.word(picWord('ui', 'locked'), 14)];
      if (i === next) kids.push(el('span', { class: 'kd-hand', 'aria-hidden': 'true' }, '\ud83d\udc47'));
      const cls = 'kd-planet' + (open ? '' : ' kd-locked') + (i === next ? ' kd-next-pl' : '') + (i === review ? ' kd-review' : '');
      const b = UI.btn(kids, () => {
        if (!open) { UI.anim(b, 'wiggle'); return; }
        go('planet', { pid: p.id });
      }, { cls, aria: open ? p.label : 'Locked' });
      b.setAttribute('data-planet', p.id);
      grid.append(b);
    });
    return next;
  };

  const center = (i, smooth) => {
    const b = grid.children[i];
    if (!b) return;
    const bb = b.getBoundingClientRect(), vb = body.getBoundingClientRect();
    const top = body.scrollTop + (bb.top + bb.height / 2) - (vb.top + vb.height / 2);
    const max = Math.max(0, body.scrollHeight - body.clientHeight);
    const y = Math.max(0, Math.min(max, Math.round(top)));
    if (smooth && typeof body.scrollTo === 'function') body.scrollTo({ top: y, behavior: 'smooth' });
    else body.scrollTop = y;
  };

  const next = draw();
  center(next, !reduced);
  try { Promise.resolve(API.preload(Object.values(KW.voice).concat(planetWords(KW.planets[next].id).map(w => w.he)))).then(() => {}, () => {}); } catch (e) { /* the app's preload never throws */ }

  if (ST.hello()) {                                  // the first Star Map of the day (2.4, flag f.h)
    const cap = UI.captain(56);
    const pop = el('div', { class: 'kd-hello', 'aria-hidden': 'true' }, cap);
    box.append(pop);
    AU.sayLine('hello');
    cap.talk(AU.ms(voiceLine('hello')));
    after(() => pop.classList.add('kd-hello-out'), 4000);
    after(() => pop.remove(), 4600);
  }

  return {
    state() {
      if (gamesOpen() !== games) { go('map'); return; }                // a cloud read opened the games
      const top = body.scrollTop, all = box.scrollTop; draw(); body.scrollTop = top; box.scrollTop = all;       // in a very narrow window the whole screen scrolls (00-kids.css)
    },
  };
};

/* the planets' circle colours (2.11's palette), in turn */
const PLANET_COLORS = ['#2ec4b6', '#ff6fb5', '#ffd166', '#7bd389', '#9b5de5'];
/* === 22-planet.js === */
/* ---------- Kids screen: a Planet; its groups and steps (notes/kids/SPEC-KIDS.md 1.2, 2.5, 3.1) ----------
   go('planet', {pid}). Top bar: "\u2b05 Map" (left), the planet's icon and name (centre). Word cards in 3 columns, square
   ((min(W, 540) - 56) / 3): a met word shows its picture (48 px, on its light tile), its word (2.12) and 3 small stars, and a tap plays
   the word and bounces the card; an unmet word shows a soft "?" card that wiggles. The 88 px action bar at the bottom
   holds the next step (1.2):
     step < 2g, even   "\ud83d\udc4b New words"  -> go('meet', {pid, group: step / 2})
     step < 2g, odd    "\ud83c\udfaf Play"       -> go('play', {pid, group: (step - 1) / 2})
     step = 2g         "\ud83d\ude80 Go!"        -> go('level', {pid})      and "\ud83d\udd0e Find it" -> go('play', {pid, find: true})
   While the level is open and not won, "\ud83d\ude80 Go!" is the big yellow button (64 px) with the glow and a bouncing \ud83d\udc47, and
   "\ud83d\udd0e Find it" a smaller panel-coloured one (44 px) beside it; after the first win both are the same size (64 px).
   Each of these taps calls api.unlock() as the first line of its click (6.2). Entering a planet preloads its words.

   Groups (3.1): a planet of n words has g = ceil(n / 4) groups in list order, sizes as even as possible
   (size_i = floor(n / g) + (i < n mod g ? 1 : 0)). Steps: Meet 1, Play 1, Meet 2, Play 2[, Meet 3, Play 3]; the saved
   step is the number done (0 ... 2g), the level is open at 2g, the planet is won when its best stars >= 1, and planet
   i is open when i = 0 or planet i - 1 is won. The screens this one opens read these args:
     meet  {pid, group, i}     group 0-based; i the word shown (default 0)
     play  {pid, group}        the Play step of that group; {pid, find: true} the practice game of an open planet
     level {pid} */

function groupsOf(pid) {                         // [[word, ...], ...] in list order (3.1)
  const ws = planetWords(pid), n = ws.length, g = Math.ceil(n / 4), out = [];
  let at = 0;
  for (let i = 0; i < g; i++) {
    const size = Math.floor(n / g) + (i < n % g ? 1 : 0);
    out.push(ws.slice(at, at + size));
    at += size;
  }
  return out;
}
function planetOpen(i) { return i === 0 || (i > 0 && i < KW.planets.length && ST.won(KW.planets[i - 1].id)); }
function dueCount(pid) { return planetWords(pid).filter(w => ST.met(w.id) && ST.due(w.id)).length; }

SCREENS.planet = (box, args) => {
  const pi = planetIndex(args.pid);
  const map = UI.btn('\u2b05 Map', () => go('map'), { cls: 'kd-tomap' });
  if (pi < 0) { box.append(UI.top(map)); return null; }
  const p = KW.planets[pi], pid = p.id;
  const title = el('h2', { class: 'kd-pl-title' }, [el('span', { class: 'kd-pl-icon', 'aria-hidden': 'true' }, p.icon), el('span', null, p.label)]);
  const grid = el('div', { class: 'kd-cards' });
  const bar = el('div', { class: 'kd-bar kd-pl-bar' });
  box.append(UI.top(map, title, null), el('div', { class: 'kd-body kd-pl-body' }, grid), bar);

  const draw = () => {
    for (const c of grid.querySelectorAll('canvas')) { c.width = 0; c.height = 0; }
    grid.textContent = '';
    const fs = picFs((Math.min(box.clientWidth || 390, 540) - 56) / 3 - 4, 16);
    for (const w of planetWords(pid)) {
      if (ST.met(w.id)) {
        const card = UI.btn([UI.pic(w.emoji, 48, 'tile'), UI.word(picWord('word', w.id), fs), UI.stars(ST.stars(w.id))], () => { AU.sayWord(w); UI.anim(card, 'bounce'); }, { cls: 'kd-wc kd-wc-met', aria: w.he, sound: false });
        card.setAttribute('data-word', w.id);
        grid.append(card);
      } else {
        const card = UI.btn(el('span', { class: 'kd-q', 'aria-hidden': 'true' }, '?'), () => UI.anim(card, 'wiggle'), { cls: 'kd-wc kd-wc-new', aria: '?' });
        card.setAttribute('data-word', w.id);
        grid.append(card);
      }
    }
    bar.textContent = '';
    const g = ST.groups(pid), step = ST.step(pid);
    if (step < 2 * g) {
      const gi = Math.floor(step / 2);
      const b = step % 2 === 0
        ? UI.btn('\ud83d\udc4b New words', () => go('meet', { pid, group: gi, i: 0 }), { main: true, unlock: true, cls: 'kd-step kd-big' })
        : UI.btn('\ud83c\udfaf Play', () => go('play', { pid, group: gi }), { main: true, unlock: true, cls: 'kd-step kd-big' });
      b.setAttribute('data-step', step % 2 === 0 ? 'meet' : 'play');
      bar.append(b);
      return;
    }
    const won = ST.won(pid);
    const goBtn = UI.btn('\ud83d\ude80 Go!', () => go('level', { pid }), { main: true, unlock: true, cls: 'kd-step kd-go' + (won ? ' kd-even' : ' kd-big kd-glow') });
    const find = UI.btn('\ud83d\udd0e Find it', () => go('play', { pid, find: true }), { unlock: true, cls: 'kd-step kd-find' + (won ? ' kd-even' : ' kd-small') });
    goBtn.setAttribute('data-step', 'go'); find.setAttribute('data-step', 'find');
    if (!won) goBtn.append(el('span', { class: 'kd-hand', 'aria-hidden': 'true' }, '\ud83d\udc47'));
    bar.append(goBtn, find);
  };
  draw();
  try { Promise.resolve(API.preload(planetWords(pid).map(w => w.he))).then(() => {}, () => {}); } catch (e) { /* the app's preload never throws */ }
  return { state: draw };
};
/* === 23-meet.js === */
/* ---------- Kids screen: Meet (notes/kids/SPEC-KIDS.md 2.6, 3.2, 6.2, 6.7) ----------
   go('meet', {pid, group, i}): word i of the group (22-planet.js groupsOf), one at a time, in list order.
   - "\u2b05" (44 px, aria-label "Back") top left: back to the Planet; the step is not counted, and nothing is written for
     the words not yet shown.
   - The word as UI.wordCard draws it (20-ui.js): the picture on its light tile, clamp(H - 364, 96, 150) px (H = the
     host's height, 7.2), a tap on it plays the word again; the Hebrew (48 px, niqqud, rtl); the transliteration (24
     px, the stressed syllable bold, D14); the 72 px speaker ("Hear it"), a second tap within 4 s slow.
   - On arrival: say(['\u05d4\u05b4\u05e0\u05b5\u05bc\u05d4!', word]) (AU.sayFrame, inside the tap that opened the card, F6); the word is marked met
     if it has no entry (ST.meet, 3.2); the speaker's ring spins while the word's pack loads (api.preload).
   - A fixed 88 px bar: dots for word k of n and a 64 px "Next", enabled when the first say ends, or 3 s after the
     word's sound is there, or 12 s after the word shows, whichever is first. After the last word of the group "Next" counts the Meet step (ST.stepDone, saved only if
     larger) and opens Play for the same group.
   - Keys (8.5): r / R replays the word; Enter and Space replay it only when no button has the focus (else the
     handler returns false and the browser presses the focused button). */

const MEET_NEXT_MS = 3000, MEET_LATE_MS = 12000;

SCREENS.meet = (box, args) => {
  const pi = planetIndex(args.pid);
  const groups = pi < 0 ? [] : groupsOf(args.pid);
  const gi = Math.max(0, Math.min(groups.length - 1, args.group | 0));
  const ws = groups[gi] || [];
  if (!ws.length) { box.append(UI.top(UI.back(() => go('map')))); return null; }
  const pid = args.pid, i = Math.max(0, Math.min(ws.length - 1, args.i | 0)), w = ws[i];
  const gen = GEN;
  const picBox = () => Math.max(96, Math.min(150, (($('kd') && $('kd').clientHeight) || 844) - 364));
  let size = picBox();
  const card = UI.wordCard(w, { box: size });
  const next = UI.btn('Next', () => {
    if (i < ws.length - 1) { go('meet', { pid, group: gi, i: i + 1 }); return; }
    ST.stepDone(pid, 2 * gi + 1);
    go('play', { pid, group: gi });
  }, { main: true, cls: 'kd-next' });
  next.disabled = true;
  next.setAttribute('aria-disabled', 'true');
  const ready = () => {
    if (gen !== GEN || !next.disabled) return;
    next.disabled = false;
    next.removeAttribute('aria-disabled');
  };
  box.append(
    UI.top(UI.back(() => go('planet', { pid })), null, null),
    el('div', { class: 'kd-body kd-meet-body' }, card),
    el('div', { class: 'kd-bar kd-meet-bar' }, [UI.dots(ws.length, i, i), next]));

  AU.sayFrame('here', w).then(ready, ready);               // the clip starts here, inside the tap (F6)
  const got = (() => { try { return API.preload([w.he]); } catch (e) { return Promise.resolve(false); } })();
  got.then(() => { if (gen === GEN) after(ready, MEET_NEXT_MS); });   // counted from when the word's sound is there: on a slow network the first words went by unheard
  after(ready, MEET_LATE_MS);                              // but a network that never answers does not hold a child up
  ST.meet(w.id);
  UI.loading(card.speaker, got);

  const replay = () => { AU.sayWord(w); UI.anim(card.picture, 'bounce'); };
  return {
    key(k) {
      if (k === 'r' || k === 'R') { replay(); return true; }
      if (k === 'Enter' || k === ' ' || k === 'Spacebar') {
        const a = ROOT && ROOT.activeElement;
        if (a && a.tagName === 'BUTTON') return false;
        replay();
        return true;
      }
      return false;
    },
    resize() {
      const s = picBox();
      if (s === size) return;
      size = s;
      UI.retile(card.picture, w.emoji, s);
    },
  };
};
/* === 24-play.js === */
/* ---------- Kids screen: Play, the picture game; the question picker (notes/kids/SPEC-KIDS.md 2.7, 3.3-3.5, 6.2, 8.5) ----------
   go('play', {pid, group}) is the Play step after Meet of that group (0-based); go('play', {pid, find: true}) is
   "\ud83d\udd0e Find it", the practice game of a planet whose level is open. Both are the same 6-question game (1.2).

   The questions (3.3; "due" and the review list are 3.5's; FIRST_DUE, GAME_LEN and GAP are 10-state.js's):
     Play     first up to FIRST_DUE due words from the review list (not of the group); then the 6: each word of the
              group once, filled to 6 from the review list (words not asked today, not already in this game, due words
              first), then, if still short, the group's words again, fewest stars first
     Find it  first up to FIRST_DUE due words of other planets from the review list; then 6 words of this planet in
              review order (due first, then the earliest due day, fewest stars, ties at random)
   So a game has 6-9 questions and the dots show its count. The due words come first, in review order; the 6 are
   shuffled, then fixed so the same word never comes twice in a row.
   The review list (3.5): the met words not asked today (a set kept in memory, reset when today() changes) and not
   already in the game: due words with under 3 stars, then due 3-star words, then words not due yet; inside each, the
   earliest due day first, then fewest stars, ties at random. A word whose stored day is in the future is due now
   (its due day reads as today). A word counts as asked when its question shows.
   The pictures (3.3, D8): the asked word and 1 distractor if it has 0 stars, else 2, from the asked word's own planet,
   met words first (random), then unmet words; never a never-together pair (KW.never) in one question, and never a
   sound-alike pair (KW.alike) while either word has 0 stars; shuffled, so the right one's place is random.
   QP.levelWord(pid, k, used) is the level's question k (0-based, calls and orders together, 3.5): even k a word of this
   planet (fewest stars, then the oldest day, never one in used), odd k the first word of the review list that is not
   of this planet and not in used (this planet's when there is none). 31-level.js calls it and QP.options.

   The screen (2.7; 7.2's Play stack: top bar 64, the captain row 96, 8, the text line 64, 12, the pictures, 16):
   - "\u2b05" (aria-label "Back") and the progress dots in the top bar: back to the Planet; the step is not counted,
     answers already given keep their stars.
   - The captain (56 px) and a 96 px speaker ("Hear it again"); under them a 64 px line, always reserved.
   - A question: say(['\u05d0\u05b5\u05d9\u05e4\u05b9\u05d4?']) (inside the tap that opened Play for the first one, F6); when it ends the pictures pop
     in (2: 140 px, 3: 101-120 px, 7.2) and say([word]). They can be tapped as soon as they show. The speaker replays
     the word (a second tap within 4 s slow).
   - Right on the first tap: the picture bounces and sparkles; say([praise, word]); ST.right (3.4); a star flies to the
     question's dot if the word earned one; the Hebrew and the transliteration show in the line for 1.2 s; then the
     next question (once the say has ended, 5 s at most).
   - Wrong: the picture shakes, dims and is disabled; say(['\u05db\u05b4\u05bc\u05de\u05b0\u05e2\u05b7\u05d8!', word]); after 2 wrong taps (3 pictures) or 1 (2)
     the right picture glows. A right tap after a wrong one: say(['\u05e0\u05b8\u05db\u05d5\u05b9\u05df!', word]), no star.
   - No sound (6.3): api.audio() is false, or a say the game started resolved "mute" (05-audio.js AU.say: false while
     still the newest, with no stop after it): the Hebrew and the transliteration show in the line, so a grown-up can
     read them out. A say Kids cut off itself never shows it; a later say that plays hides it again.
   - After the last question an end card: the game's words (Play: the group's) with their stars, and "Next" (back to
     the Planet). Play counts its step when the end card shows, whatever the answers were (ST.stepDone).
   - Keys (8.5): 1-3 pick picture 1-3; r / R replays the word; Enter and Space replay it only when no button has the
     focus (else false: the browser presses the focused button).
   - Page hide (10.1, 6.7: 'hide' pauses and stops audio; 20-ui.js onHide has already called AU.stop): the game holds.
     A right answer's advance that comes due after a hide does not open the next question; the child's next tap on
     the screen (anywhere but "\u2b05", which still goes back) or a game key (1-3, r, Enter, Space) opens it, so its
     say(['\u05d0\u05b5\u05d9\u05e4\u05b9\u05d4?']) starts inside that tap (F6) and never in a hidden page. Any tap or game key ends the hold, so a
     hide in the middle of a question changes nothing once the child answers. */

const PLAY_RIGHT_MS = 1200;    // the right word's line (2.7)
const PLAY_WAIT_MS = 5000;     // the longest wait for the feedback say before the next question
const PLAY_AGAIN = 7000;      // help that needs no asking, as in the mini-games (XK14): so long after the word with no tap it is said again;
                              // so long after that once more, and the right picture glows (then its word earns no star)
const PLAY_LATE = 8000;       // a word that is still not over so long after its own length (a slow line): it stands there in letters, as without sound (2.7)
const PLAY_NARROW = 344;       // 7.2: under 344 px wide the picture row has padding 8 and gap 8

/* the words asked today (3.5), in memory; reset when today() changes */
const ASKED = { day: -1, ids: new Set() };
function askedToday() {
  const d = today();
  if (ASKED.day !== d) { ASKED.day = d; ASKED.ids = new Set(); }
  return ASKED.ids;
}

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
const pairKey = (a, b) => (a < b ? a + '|' + b : b + '|' + a);
let PAIRS = null;
const pairSets = () => PAIRS || (PAIRS = {
  never: new Set((KW.never || []).map(x => pairKey(x[0], x[1]))),
  alike: new Set((KW.alike || []).map(x => pairKey(x[0], x[1]))),
});

/* the review order of one met word (3.5): tier 0 due under 3 stars, 1 due at 3 stars, 2 not due yet */
function reviewKey(id) {
  const s = ST.stars(id), e = ST.entry(id), d = today();
  const dueDay = e && e[1] > d ? d : ST.dueDay(id);
  return { id, tier: !ST.due(id) ? 2 : s === 3 ? 1 : 0, due: dueDay, s, day: e ? e[1] : 0, r: Math.random() };
}
const byReview = (a, b) => a.tier - b.tier || a.due - b.due || a.s - b.s || a.r - b.r;

const QP = {
  allowed(a, b) {                              // may a and b show in one question (3.3)
    const k = pairKey(a, b), P = pairSets();
    if (P.never.has(k)) return false;
    if (P.alike.has(k) && (ST.stars(a) === 0 || ST.stars(b) === 0)) return false;
    return true;
  },
  review(not) {                                // the review list, as word ids (not: a Set of ids already in the game)
    const asked = askedToday(), skip = not || new Set();
    return KW.words.filter(w => ST.met(w.id) && !asked.has(w.id) && !skip.has(w.id)).map(w => reviewKey(w.id)).sort(byReview);
  },
  weakest(ids) {                               // fewest stars first, then the oldest day, ties at random
    return ids.map(id => ({ id, s: ST.stars(id), d: ST.met(id) ? ST.entry(id)[1] : 0, r: Math.random() }))
      .sort((a, b) => a.s - b.s || a.d - b.d || a.r - b.r).map(x => x.id);
  },
  duePrefix(inQ) {                             // up to FIRST_DUE due words, in review order; each is added to inQ
    const out = [];
    for (const x of QP.review(inQ)) {
      if (out.length >= FIRST_DUE || x.tier === 2) break;
      out.push(x.id); inQ.add(x.id);
    }
    return out;
  },
  noRepeat(list, prev) {                       // shuffled, with no word twice in a row (nor the first equal to prev)
    const ok = a => a.every((id, i) => id !== (i ? a[i - 1] : prev));
    for (let t = 0; t < 60; t++) { const a = shuffle(list.slice()); if (ok(a)) return a; }
    const left = new Map();                    // greedy: the word with the most copies left that may come next
    for (const id of list) left.set(id, (left.get(id) || 0) + 1);
    const out = [];
    let last = prev;
    while (out.length < list.length) {
      const c = shuffle([...left.keys()].filter(id => left.get(id) > 0 && id !== last)).sort((a, b) => left.get(b) - left.get(a));
      const id = c.length ? c[0] : [...left.keys()].find(k => left.get(k) > 0);
      out.push(id); left.set(id, left.get(id) - 1); last = id;
    }
    return out;
  },
  play(pid, gi) {                              // the questions of Play after Meet of group gi (3.3)
    const gs = groupsOf(pid), grp = (gs[gi] || []).map(w => w.id);
    if (!grp.length) return [];
    const inQ = new Set(grp), pre = QP.duePrefix(inQ);
    const six = grp.slice(0, GAME_LEN);
    for (const x of QP.review(inQ)) { if (six.length >= GAME_LEN) break; six.push(x.id); inQ.add(x.id); }
    while (six.length < GAME_LEN) for (const id of QP.weakest(grp)) { if (six.length >= GAME_LEN) break; six.push(id); }
    return pre.concat(QP.noRepeat(six, pre[pre.length - 1]));
  },
  find(pid) {                                  // the questions of "\ud83d\udd0e Find it" on this planet (3.3)
    const ws = planetWords(pid).map(w => w.id);
    if (!ws.length) return [];
    const pre = QP.duePrefix(new Set(ws));
    const mine = ws.map(id => (ST.met(id) ? reviewKey(id) : { id, tier: 0, due: -1, s: 0, r: Math.random() })).sort(byReview).map(x => x.id);
    const six = [];
    for (let i = 0; i < GAME_LEN; i++) six.push(mine[i % mine.length]);
    return pre.concat(QP.noRepeat(six, pre[pre.length - 1]));
  },
  levelWord(pid, k, used) {                    // the level's question k (3.5): an id, or null
    const u = used || new Set(), ws = planetWords(pid).map(w => w.id);
    const mine = QP.weakest(ws.filter(id => !u.has(id)))[0] || null;
    if (k % 2 === 0) return mine;
    const r = QP.review(new Set([...u, ...ws]))[0];
    return r ? r.id : mine;
  },
  options(id) {                                // the pictures of one question: word ids, shuffled (3.3, D8)
    const w = word(id);
    if (!w) return [];
    const n = ST.stars(id) === 0 ? 1 : 2;
    const others = planetWords(w.p).filter(x => x.id !== id && QP.allowed(id, x.id));
    const cand = shuffle(others.filter(x => ST.met(x.id))).concat(shuffle(others.filter(x => !ST.met(x.id)))).map(x => x.id);
    let pick = cand.slice(0, 1);
    if (n === 2) {                             // the allowed pair with the most met words, met ones in their random order
      let best = 3;
      for (let i = 0; i < cand.length; i++) for (let j = i + 1; j < cand.length; j++) {
        const un = (ST.met(cand[i]) ? 0 : 1) + (ST.met(cand[j]) ? 0 : 1);
        if (un < best && QP.allowed(cand[i], cand[j])) { best = un; pick = [cand[i], cand[j]]; }
      }
    }
    return shuffle([id].concat(pick));
  },
  asked(id) { askedToday().add(id); },
};

/* the picture sizes of 7.2 for the #kd box: {pad, gap, p3, p2} */
function playSizes() {
  const kd = $('kd');
  const W = Math.min((kd && kd.clientWidth) || 390, 540), H = (kd && kd.clientHeight) || 844;
  const pad = W < PLAY_NARROW ? 8 : 16, gap = W < PLAY_NARROW ? 8 : 12;
  return {
    pad, gap,
    p3: Math.max(96, Math.min(120, Math.floor((W - 2 * pad - 2 * gap) / 3), H - 260)),
    p2: Math.max(96, Math.min(140, Math.floor((W - 2 * pad - gap) / 2), H - 260)),
  };
}



SCREENS.play = (box, args) => {
  const pi = planetIndex(args.pid);
  const pid = args.pid, find = !!args.find;
  const toPlanet = () => go('planet', { pid });
  if (pi < 0) { box.append(UI.top(UI.back(() => go('map')))); return null; }
  const gs = groupsOf(pid), gi = Math.max(0, Math.min(gs.length - 1, args.group | 0));
  let Q = find ? QP.find(pid) : QP.play(pid, gi);
  let forced = false;
  
  Q = Q.filter(id => !!word(id));
  if (!Q.length) { box.append(UI.top(UI.back(toPlanet))); return null; }
  const endIds = forced ? [...new Set(Q)]
    : find ? planetWords(pid).map(w => w.id).filter(id => Q.indexOf(id) >= 0)
      : gs[gi].map(w => w.id);
  const gen = GEN, reduced = UI.reduced();

  const dots = el('div', { class: 'kd-dots kd-play-dots', 'aria-hidden': 'true' });
  const cap = UI.captain(56);
  let cur = null;           // the open question: {id, w, opts, misses, first, shown, busy, btns}
  const spk = UI.speaker({ size: 96, aria: 'Hear it again', say: slow => { if (cur) track(cur, AU.sayWord(cur.w, slow), [cur.w.he], slow); } });
  const line = el('div', { class: 'kd-line', 'aria-live': 'polite' });
  const pics = el('div', { class: 'kd-pics' });
  const body = el('div', { class: 'kd-body kd-play-body' }, [el('div', { class: 'kd-play-cap' }, [cap, spk]), line, pics]);
  box.append(UI.top(UI.back(toPlanet), dots, null), body);

  let qi = -1, lineWhy = '';
  const stars = [];         // per question: true when its word earned a star
  const live = q => gen === GEN && q === cur;
  let held = false;         // a page hide since the child's last tap or game key
  let pending = null;       // the question whose advance came due while held: the next tap opens the next one
  /* the child is back: end the hold; if an advance waits, open the next question now (inside this tap or key, F6) */
  const wake = () => {
    held = false;
    const q = pending;
    pending = null;
    if (q && live(q)) { ask(); return true; }
    if (cur && !saying) help(cur);
    return false;
  };
  ON(box, 'click', e => {   // capture: runs before the tapped button's own handler
    if (gen !== GEN) return;
    const t = e.target;
    if (pending && t && t.closest && t.closest('.kd-back')) return;    // "\u2b05" still goes back
    if (wake()) { e.stopPropagation(); e.preventDefault(); }           // this tap opened the next question, nothing more
  }, true);

  const drawDots = () => {
    dots.textContent = '';
    for (let i = 0; i < Q.length; i++) dots.append(el('i', { class: (i < qi ? 'on' : i === qi ? 'cur' : '') + (stars[i] ? ' star' : '') }));
  };
  const showLine = (w, why) => {
    line.textContent = '';
    line.append(UI.he(w.he), UI.tr(w.tr));
    line.classList.add('on');
    line.setAttribute('data-why', why);
    lineWhy = why;
  };
  const hideLine = () => { line.classList.remove('on'); line.removeAttribute('data-why'); line.textContent = ''; lineWhy = ''; };
  /* a child who does nothing (PLAY_AGAIN): counted anew from the end of every say and from the tap that ends a hold; never while a word is on
     its way or being said (PLAY_LATE at most), while the page was away since the last tap (held), and not after the glow */
  let helps = 0, says = 0, saying = false;
  function help(q) {
    const me = ++helps;
    after(() => {
      if (me !== helps || !live(q) || !q.shown || q.busy || held || q.helped > 1) return;
      if (++q.helped > 1) { q.first = false; const r = q.btns[q.opts.indexOf(q.id)]; if (r) r.classList.add('kd-hint'); }
      replay();
    }, PLAY_AGAIN);
  }
  /* every say the game starts: the captain talks while it plays; its result decides the no-sound line (6.3) */
  function track(q, p, texts, slow) {
    let ms = 0;
    for (const t of texts) ms += AU.ms(t, slow);
    cap.talk(ms);
    const me = ++says, over = () => { if (me !== says) return; saying = false; if (live(q)) help(q); };
    helps++; saying = true;
    after(() => {
      if (me !== says || !saying) return;
      if (live(q) && lineWhy !== 'right') showLine(q.w, 'mute');
      if (live(q) && !q.shown) showPics(q, true); else over();        // the pictures never wait for longer than this for "where?"
    }, ms + PLAY_LATE);
    return p.then(r => {
      over();
      if (!live(q)) return r;
      if (r.mute) { if (lineWhy !== 'right') showLine(q.w, 'mute'); } else if (r.ok && lineWhy === 'mute') hideLine();
      return r;
    });
  }
  const sizes = () => {
    const s = playSizes(), n = cur ? cur.opts.length : 3, size = n === 2 ? s.p2 : s.p3;
    pics.style.padding = '0 ' + s.pad + 'px'; pics.style.gap = s.gap + 'px'; pics.style.height = size + 'px';
    return size;
  };
  const freePics = () => { for (const c of pics.querySelectorAll('canvas')) { c.width = 0; c.height = 0; } pics.textContent = ''; };

  function showPics(q, sayIt) {
    if (!live(q) || q.shown) return;
    q.shown = true;
    const size = sizes();
    q.btns = q.opts.map((id, i) => {
      const w = word(id);
      const b = UI.btn(UI.tile(w.emoji, size, picWord('word', id)), () => tap(q, i), { cls: 'kd-picb kd-in', aria: 'Picture ' + (i + 1), sound: false });
      b.style.width = size + 'px'; b.style.height = size + 'px';
      b.setAttribute('data-word', id);
      return b;
    });
    pics.append(...q.btns);
    after(() => { for (const b of q.btns) b.classList.remove('kd-in'); }, 320);   // the pop-in once (reduced motion: none, in the CSS)
    if (sayIt) track(q, AU.sayWord(q.w), [q.w.he], false);
  }

  function ask() {
    qi++;
    cur = null;
    freePics(); hideLine();
    if (qi >= Q.length) { end(); return; }
    const id = Q[qi];
    QP.asked(id);
    const q = { id, w: word(id), opts: QP.options(id), misses: 0, first: true, shown: false, busy: false, helped: 0, btns: [] };
    cur = q;
    drawDots(); sizes();
    let audio = true;
    try { audio = !!API.audio(); } catch (e) { audio = false; }
    if (!audio) showLine(q.w, 'mute');
    const where = voiceLine('where');
    if (where && AU.hasClip(where)) {
      track(q, AU.sayLine('where'), [where], false).then(r => { if (live(q)) showPics(q, !r.cut); });
    } else showPics(q, true);
  }

  function tap(q, i) {
    if (!live(q) || !q.shown || q.busy) return;
    const b = q.btns[i], id = q.opts[i];
    if (!b || b.disabled) return;
    if (id === q.id) {
      q.busy = true;
      FX.play('right');
      b.classList.add('kd-right');
      let p;
      if (q.first) {
        const earned = ST.right(id);
        const praise = AU.praise();
        p = track(q, AU.sayFrame(praise, q.w), [voiceLine(praise), q.w.he], false);
        if (earned > 0) { stars[qi] = true; flyStar(b, qi); FX.play('star'); }
        showLine(q.w, 'right');
        after(() => { if (live(q) && lineWhy === 'right') hideLine(); }, PLAY_RIGHT_MS);
      } else {
        p = track(q, AU.sayFrame('right', q.w), [voiceLine('right'), q.w.he], false);
      }
      let n = 0;
      const step = () => { if (++n === 2 && live(q)) { if (held) pending = q; else ask(); } };
      after(step, PLAY_RIGHT_MS);
      let waited = false;
      const done = () => { if (!waited) { waited = true; step(); } };
      p.then(done, done);
      after(done, PLAY_WAIT_MS);
      return;
    }
    q.first = false;
    q.misses++;
    b.disabled = true;
    b.classList.add('kd-miss');
    UI.anim(b, 'shake');
    FX.play('wrong');
    track(q, AU.sayFrame('almost', q.w), [voiceLine('almost'), q.w.he], false);
    if (q.misses >= q.opts.length - 1) { const r = q.btns[q.opts.indexOf(q.id)]; if (r) r.classList.add('kd-hint'); }
  }

  function flyStar(from, k) {
    const dot = dots.children[k];
    if (!dot) return;
    const sb = box.getBoundingClientRect(), fb = from.getBoundingClientRect(), db = dot.getBoundingClientRect();
    const s = el('span', { class: 'kd-fly', 'aria-hidden': 'true' }, '\u2605');
    const x0 = reduced ? db.left + db.width / 2 : fb.left + fb.width / 2, y0 = reduced ? db.top + db.height / 2 : fb.top + fb.height / 2;
    s.style.left = Math.round(x0 - sb.left - 14) + 'px'; s.style.top = Math.round(y0 - sb.top - 14) + 'px';
    s.style.setProperty('--dx', Math.round(db.left + db.width / 2 - x0) + 'px');
    s.style.setProperty('--dy', Math.round(db.top + db.height / 2 - y0) + 'px');
    box.append(s);
    after(() => { s.remove(); drawDots(); }, 700);
  }

  function end() {
    cur = null;
    if (!find && !forced) ST.stepDone(pid, 2 * gi + 2);
    drawDots();
    for (const c of body.querySelectorAll('canvas')) { c.width = 0; c.height = 0; }
    body.textContent = '';
    const list = el('div', { class: 'kd-end-ws', 'data-n': endIds.length }, endIds.map(id => {
      const w = word(id);
      return el('div', { class: 'kd-end-w', 'data-word': id }, [UI.pic(w.emoji, 56, 'tile'), UI.word(picWord('word', id), 14), UI.stars(ST.stars(id))]);
    }));
    const next = UI.btn('Next', toPlanet, { main: true, cls: 'kd-next' });
    body.append(UI.card([list, next], 'kd-end'));
  }

  const replay = () => { if (cur) { track(cur, AU.sayWord(cur.w), [cur.w.he], false); UI.anim(spk, 'pop'); } };
  ask();
  try { UI.loading(spk, Promise.resolve(API.preload([...new Set(Q)].map(id => word(id).he)))); } catch (e) { /* the app's preload never throws */ }

  return {
    hide() { held = true; },
    key(k) {
      const game = k === '1' || k === '2' || k === '3' || k === 'r' || k === 'R' || k === 'Enter' || k === ' ' || k === 'Spacebar';
      if (game && pending) {
        const a = ROOT && ROOT.activeElement;
        if ((k === 'Enter' || k === ' ' || k === 'Spacebar') && a && a.tagName === 'BUTTON') return false;   // its click wakes the game
        wake();
        return true;
      }
      if (game) held = false;
      if (k === '1' || k === '2' || k === '3') {
        const q = cur;
        if (!q || !q.shown || !q.btns[+k - 1]) return false;
        tap(q, +k - 1);
        return true;
      }
      if (k === 'r' || k === 'R') { if (!cur) return false; replay(); return true; }
      if (k === 'Enter' || k === ' ' || k === 'Spacebar') {
        const a = ROOT && ROOT.activeElement;
        if (a && a.tagName === 'BUTTON') return false;
        if (!cur) return false;
        replay();
        return true;
      }
      return false;
    },
    resize() {
      const q = cur;
      if (!q || !q.shown) { sizes(); return; }
      const size = sizes();
      q.btns.forEach((b, i) => {
        UI.retile(b, word(q.opts[i]).emoji, size);
      });
    },
  };
};
/* === 25-stickers.js === */
/* ---------- Kids screens: the sticker book and the new-sticker card; the reward odds (notes/kids/SPEC-KIDS.md 2.9, 5) ----------
   Stickers (5.2): 24 slots, one per planet in planet order (KW.stickers, earned at the planet's first level win), then
   the 3 rare ones (KW.rare: \ud83e\udd84, then \ud83d\udc8e, then \ud83d\udc51). Saved as s (24 x 0/1, 10-state.js).

   go('stickers'): top bar "\u2b05 Map" and the title "Stickers"; a 4 x 6 grid (7.2: cell (W - 62) / 4, the sticker
   min(80, cell - 8), W the column up to 540). Owned: the sticker on its white tile with the outline (2.11); a tap
   wiggles it with the 'pop' sound. Not owned: a dim "?" circle, which takes no tap.

   go('sticker', {list, to}): the new-sticker card (2.9), one per sticker in list (indexes 0-23; 24 and up: a mini-game's own, 40-games.js), then the screen
   to = [name, args]. The sticker at 120 px spins in (fades in with reduced motion), the captain says
   "\u05de\u05b7\u05d3\u05b0\u05d1\u05b5\u05bc\u05e7\u05b8\u05d4 \u05d7\u05b2\u05d3\u05b8\u05e9\u05b8\u05c1\u05d4!" (spoken only, inside the tap that opened the card), and "Next \u27a1" (64 px) opens the next
   card or, after the last, the screen to. The level (31-level.js) opens it from any of the win card's three buttons
   when the win earned a sticker, before the screen that button leads to.

   REW (5.1, 5.3), called by the level when a level is won:
     REW.win(pid, stars)   ST.win (the best stars; the planet's sticker at its first win), then, after a 3-star win, if
                           a rare sticker is missing, the next missing one with odds 1 in 4 (Math.random() < 0.25).
                           Returns {first, stickers: [index, ...]} in the order the cards show them
     REW.dance()           the alien dance after the win card appears: 1 win in 4 (Math.random() < 0.25)
     REW.emoji(i)          the sticker of slot i */

const RARE_ODDS = 0.25;
const DANCE_ODDS = 0.25;

const REW = {
  emoji(i) { return i >= 0 && i < 21 ? KW.stickers[i] || '' : i >= 21 && i < 24 ? KW.rare[i - 21] || '' : gameSticker(i); },
  win(pid, stars) {
    const r = ST.win(pid, stars), out = [];
    if (r.sticker >= 0) out.push(r.sticker);
    if (stars >= 3) {
      const i = ST.nextRare();
      if (i >= 0 && Math.random() < RARE_ODDS && ST.giveSticker(i)) out.push(i);
    }
    return { first: r.first, stickers: out };
  },
  dance() { return Math.random() < DANCE_ODDS; },
};

/* the sticker size of 7.2 for the #kd box */
function stickerSize() {
  const kd = $('kd');
  const W = Math.min((kd && kd.clientWidth) || 390, 540);
  return Math.max(24, Math.min(80, Math.floor((W - 62) / 4 - 8)));
}

SCREENS.stickers = box => {
  const title = el('h2', { class: 'kd-pl-title' }, 'Stickers');
  const grid = el('div', { class: 'kd-stk-grid' });
  const body = el('div', { class: 'kd-body kd-stk-body' }, grid);
  box.append(UI.top(UI.btn('\u2b05 Map', () => go('map'), { cls: 'kd-tomap' }), title, null), body);
  let size = 0;
  const draw = () => {
    size = stickerSize();
    const fs = picFs(size + 8 - 2, 15, 5.1);             // the cell's width; "spaceship", the widest, is under 5.1 em
    for (const c of grid.querySelectorAll('canvas')) { c.width = 0; c.height = 0; }
    grid.textContent = '';
    for (let i = 0; i < 24; i++) {
      let cell;
      if (ST.sticker(i)) {
        cell = UI.btn([UI.pic(REW.emoji(i), size, 'tile'), UI.word(picWord('sticker', REW.emoji(i)), fs)], () => { FX.play('pop'); UI.anim(cell, 'wiggle'); }, { cls: 'kd-stk-c kd-stk-own', sound: false });
      } else {
        const q = el('span', { class: 'kd-stk-q', 'aria-hidden': 'true' }, '?');
        q.style.width = size + 'px'; q.style.height = size + 'px';
        cell = el('div', { class: 'kd-stk-c kd-stk-none' }, q);
      }
      cell.setAttribute('data-sticker', String(i));
      grid.append(cell);
    }
    gameStickerRows(body, size, fs);                    // under them the mini-games' own, once the games are open (40-games.js)
  };
  draw();
  return {
    state: draw,
    resize() { if (stickerSize() !== size) draw(); },
  };
};

SCREENS.sticker = (box, args) => {
  const list = (Array.isArray(args.list) ? args.list : []).filter(i => REW.emoji(i));
  const to = Array.isArray(args.to) && typeof args.to[0] === 'string' ? args.to : ['map', {}];
  const leave = () => go(to[0], to[1] || {});
  if (!list.length) { leave(); return null; }
  const i = list[0];
  const pic = el('div', { class: 'kd-stk-new kd-spin-in', 'data-sticker': String(i) }, UI.pic(REW.emoji(i), 120, 'tile'));   // reduced motion: a fade (CSS)
  const next = UI.btn('Next \u27a1', () => {
    if (list.length > 1) go('sticker', { list: list.slice(1), to, soon: args.soon });
    else leave();
  }, { main: true, cls: 'kd-next' });
  const card = UI.card([pic, UI.word(picWord('sticker', REW.emoji(i)), 22), next], 'kd-stk-card');
  box.append(el('div', { class: 'kd-body kd-stk-cardbox' }, card));
  if (args.soon) gameCalm(card);                           // after a game: not tapped away unseen (40-games.js)
  AU.sayLine('sticker');                                   // spoken only (2.10), inside the tap that opened the card (F6)
  return null;
};


/* === 30-sim.js === */
/* ---------- Kids level simulation: Snack Station (notes/kids/SPEC-KIDS.md 4.13, 8.4) ----------
   A port of notes/kids/tools/level_sim.js's SIM, copied step for step with the same arithmetic written the same way:
   kids/tests/sim_gates.js (T-K39) runs the reference's bot driver through both and requires equal results in every
   run, so the release gates of 4.12 hold for the game. Pure: no DOM, no clock, no random number source of its own
   (the level screen passes rng, seeded once per level). K, rng: 00-core.js.
   What the game adds to draw (4.13), without changing any rule: an id on each alien and the event list G.ev, which
   the level screen empties after it draws: {e: 'spawn' | 'wave' | 'boss' | 'hit' | 'cloud' | 'home' | 'grab' |
   'end' | 'energy' | 'balloon' | 'fx' | 'combo', ...}. */

/* waves by planet index: tier 1 = planets 1-3, tier 2 = 4-9, tier 3 = 10-21 (4.4) */
function wavesFor(pi) {
  const tier = pi < 3 ? 1 : pi < 9 ? 2 : 3;
  const n = tier === 1 ? 5 : tier === 2 ? 6 : 7, out = [];
  for (let w = 0; w < n; w++) {
    const size = 4 + w, list = [];
    for (let k = 0; k < size; k++) {
      let kind = 'wobbler';
      if (pi >= 1 && k % 3 === 2) kind = 'zoomer';               /* from planet 2: every third alien zooms */
      if (pi >= 3 && w >= 2 && k === size - 1) kind = 'chonk';   /* from planet 4: each wave from the 3rd ends with a chonk */
      if (tier === 3 && w >= 4 && k === 0) kind = 'chonk';       /* from planet 10: waves 5-7 also start with one */
      list.push(kind);
    }
    out.push(list);
  }
  return out;
}
/* calls: before waves 2, 4, 6 and before the boss (4.5); w = index of the wave about to start, n = the boss */
const callBefore = (w, n) => w === 1 || w === 3 || w === 5 || w === n;

/* maps (4.2): waypoints are cell coords, pads are cells */
const MAPS = {
  A: { path: [[1, -1], [1, 2], [6, 2], [6, 5], [1, 5], [1, 8], [6, 8], [6, 12]], pads: [[3, 1], [4, 3], [5, 4], [3, 6], [5, 6], [2, 7], [4, 7], [4, 9]] },
  B: { path: [[6, -1], [6, 1], [1, 1], [1, 4], [5, 4], [5, 7], [2, 7], [2, 10], [6, 10], [6, 12]], pads: [[4, 0], [2, 2], [3, 3], [3, 5], [4, 6], [4, 8], [3, 9], [4, 11]] },
  C: { path: [[3, -1], [3, 2], [6, 2], [6, 4], [1, 4], [1, 7], [6, 7], [6, 9], [2, 9], [2, 12]], pads: [[2, 3], [4, 3], [3, 5], [2, 6], [4, 6], [2, 8], [4, 8], [3, 11]] },
};
const mapFor = pi => MAPS['ABC'[pi % 3]];
function prep(map) {
  const pts = map.path.map(([c, r]) => [c + 0.5, r + 0.5]), seg = [];
  let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, d, pts[i - 1], pts[i]]); L += d; }
  const at = s => { s = Math.max(0, Math.min(L, s)); for (const [a, d, p, q] of seg) if (s <= a + d) { const t = d ? (s - a) / d : 0; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; } return pts[pts.length - 1]; };
  /* coverage: path length within range r of a pad centre, sampled every 0.05 cells */
  const cover = (pad, r) => { let n = 0; for (let s = 0; s <= L; s += 0.05) { const p = at(s); if (Math.hypot(p[0] - pad[0] - 0.5, p[1] - pad[1] - 0.5) <= r) n++; } return n * 0.05; };
  return { L, at, cover, pads: map.pads, pts };
}

/* the level (4.13): newLevel, pending, answer, place, upgrade, step, padOrder */
function newLevel(pi, opts) {
  opts = opts || {};
  const M = prep(mapFor(pi)), waves = wavesFor(pi);
  const G = { pi, M, rng: opts.rng || rng(0), hold: opts.tutorial ? 2 : 0, t: 0, energy: K.START_ENERGY + (opts.bonus || 0), snacks: K.SNACKS,
    aliens: [], robots: [], fx: [], combo: 0, sent: 0, eaten: 0, balloon: 0, bossHome: false, bossAte: false, open: null, done: false,
    kinds: Object.keys(K.ROBOTS).filter(k => K.UNLOCK[k] <= pi), scale: 1 + K.SCALE * pi, plan: [], pauses: [], pi2: 0, pj: 0,
    waves: waves.length, nid: 0, ev: [] };
  /* the schedule of spawns */
  let t = K.FIRST_WAVE_AT; const waveStart = [];
  waves.forEach((list, w) => { waveStart.push(t); list.forEach((k, j) => G.plan.push({ t: t + j * K.SPAWN_GAP, kind: k, w })); t += (list.length - 1) * K.SPAWN_GAP + K.WAVE_GAP; });
  G.plan.push({ t, kind: 'boss', w: waves.length });
  /* calls before waves 2, 4, 6 and the boss; map orders 5 s after waves 3 and 5 start */
  for (let w = 1; w <= waves.length; w++) if (callBefore(w, waves.length)) G.pauses.push({ at: w < waves.length ? waveStart[w] : t, kind: 'call', boss: w === waves.length });
  for (const w of [2, 4]) if (w < waves.length) G.pauses.push({ at: waveStart[w] + K.ORDER_AFTER, kind: 'order', fx: w === 2 ? 'cloud' : 'puddle' });
  G.pauses.sort((a, b) => a.at - b.at);
  return G;
}
function pending(G) {
  if (G.open || G.done) return G.open;
  if (G.pj >= G.pauses.length || G.pauses[G.pj].at > G.t) return null;
  const q = G.pauses[G.pj++];
  if (q.kind === 'call') G.open = { kind: 'call', boss: q.boss };
  else {
    /* three bubbles on the path at path lengths s0, s0 + 3, s0 + 6 around the lead alien (path length 4 when none is
       on the map); the right picture is in a random slot, drawn now because the bubbles show before the answer */
    const lead = G.aliens.slice().sort((a, b) => b.s - a.s)[0];
    const s0 = Math.max(1, Math.min(G.M.L - 1 - 2 * K.SLOT_GAP, (lead ? lead.s : 4) - K.SLOT_GAP));
    G.open = { kind: 'order', fx: q.fx, slots: [0, 1, 2].map(i => G.M.at(s0 + K.SLOT_GAP * i)), right: Math.floor(G.rng() * 3) };
  }
  return G.open;
}
function answer(G, firstTry, slot) {
  const q = G.open; if (!q) return; G.open = null;
  if (q.kind === 'order' && (slot === 0 || slot === 1 || slot === 2)) q.right = slot;
  if (q.kind === 'call' && q.boss) { G.balloon = firstTry ? K.BALLOON.first : K.BALLOON.later; G.ev.push({ e: 'balloon', g: G.balloon }); }
  else if (q.kind === 'call') { G.energy += firstTry ? K.CALL_RIGHT : K.CALL_LATER; G.ev.push({ e: 'energy', n: firstTry ? K.CALL_RIGHT : K.CALL_LATER }); }
  else { const p = q.slots[q.right]; G.fx.push(q.fx === 'cloud' ? { kind: 'cloud', p, until: G.t + K.CLOUD.s, cd: 0 } : { kind: 'puddle', p, until: G.t + K.PUDDLE.s }); G.ev.push({ e: 'fx', f: G.fx[G.fx.length - 1] }); }
  /* the hidden combo (4.7): 3 first-try rights in a row -> every alien on the map gets 3 giggles */
  if (firstTry) { G.combo++; if (G.combo >= K.COMBO_N) { G.combo = 0; for (const a of G.aliens) a.gg += K.COMBO_GIGGLES; G.ev.push({ e: 'combo', a: G.aliens.slice() }); } } else G.combo = 0;
}
function place(G, pad, kind) {
  const c = K.ROBOTS[kind], p = G.M.pads[pad];
  if (!c || !p || !G.kinds.includes(kind) || G.robots.some(r => r.pad === pad) || G.energy < c.cost) return false;
  G.energy -= c.cost; G.robots.push({ pad, kind, lv: 1, cd: 0, p: [p[0] + 0.5, p[1] + 0.5] }); return true;
}
function upgrade(G, pad) {
  const r = G.robots.find(x => x.pad === pad); if (!r || r.lv !== 1) return false;
  const c = K.ROBOTS[r.kind]; if (G.energy < c.up) return false;
  G.energy -= c.up; r.lv = 2; return true;
}
const stat = r => Object.assign({}, K.ROBOTS[r.kind], r.lv === 2 ? K.ROBOTS[r.kind].lv2 : {});
function step(G) {
  if (G.done || G.open || G.robots.length < G.hold) return;
  const M = G.M;
  /* spawns */
  while (G.pi2 < G.plan.length && G.plan[G.pi2].t <= G.t) {
    const s = G.plan[G.pi2++], A = K.ALIENS[s.kind];
    const gmax = s.kind === 'boss' ? A.g + K.BOSS_PER * G.pi : Math.ceil(A.g * G.scale);
    G.aliens.push({ kind: s.kind, s: 0, gg: s.kind === 'boss' ? G.balloon : 0, gmax, v: A.v, boss: s.kind === 'boss', id: ++G.nid });
    const a = G.aliens[G.aliens.length - 1];
    if (a.boss) G.ev.push({ e: 'boss', a });
    else if (G.pi2 === 1 || G.plan[G.pi2 - 2].w !== s.w) G.ev.push({ e: 'wave', w: s.w });
    G.ev.push({ e: 'spawn', a });
  }
  /* robots */
  for (const r of G.robots) {
    const st = stat(r);
    if ((r.cd -= K.STEP) > 0) continue;
    const inR = G.aliens.filter(a => { const p = M.at(a.s); return Math.hypot(p[0] - r.p[0], p[1] - r.p[1]) <= st.r; });
    if (!inR.length) continue;
    r.cd = st.every;
    if (st.area) { for (const a of inR) a.gg += st.g; G.ev.push({ e: 'hit', r, a: inR }); }
    else { const a = inR.sort((a, b) => b.s - a.s)[0]; a.gg += st.g; G.ev.push({ e: 'hit', r, a: [a] }); }
  }
  /* power-ups: a cloud gives giggles every 0.5 s to every alien inside it */
  G.fx = G.fx.filter(f => f.until > G.t);
  for (const f of G.fx) if (f.kind === 'cloud' && (f.cd -= K.STEP) <= 0) { f.cd = K.CLOUD.every; const hit = [];
    for (const a of G.aliens) { const ap = M.at(a.s); if (Math.hypot(ap[0] - f.p[0], ap[1] - f.p[1]) <= K.CLOUD.r) { a.gg += K.CLOUD.g; hit.push(a); } }
    if (hit.length) G.ev.push({ e: 'cloud', f, a: hit }); }
  /* aliens */
  for (const a of G.aliens) {
    if (a.gg >= a.gmax) continue;
    const p = M.at(a.s); let m = 1;
    for (const r of G.robots) if (r.kind === 'lullaby') { const st = stat(r); if (Math.hypot(p[0] - r.p[0], p[1] - r.p[1]) <= st.r) m = Math.min(m, st.slow); }
    for (const f of G.fx) if (f.kind === 'puddle' && Math.hypot(p[0] - f.p[0], p[1] - f.p[1]) <= K.PUDDLE.r) m = Math.min(m, K.PUDDLE.slow);
    a.s += a.v * m * K.STEP;
  }
  const keep = [];
  for (const a of G.aliens) {
    if (a.gg >= a.gmax) { G.sent++; G.energy += K.ALIENS[a.kind].e; if (a.boss) G.bossHome = true; G.ev.push({ e: 'home', a }); continue; }
    if (a.s >= M.L) { const eat = K.ALIENS[a.kind].eat; G.snacks = Math.max(0, G.snacks - eat); G.eaten += eat; if (a.boss) G.bossAte = true; G.ev.push({ e: 'grab', a, n: eat }); continue; }
    keep.push(a);
  }
  G.aliens = keep;
  G.t += K.STEP;
  if (G.snacks <= 0) G.done = true;
  if (G.pi2 >= G.plan.length && !G.aliens.length) G.done = true;
  if (G.done) G.ev.push({ e: 'end', won: G.snacks > 0 });
}
function padOrder(pi) { const M = prep(mapFor(pi)); return M.pads.map((p, i) => ({ i, c: M.cover(p, K.ROBOTS.bubble.r) })).sort((a, b) => b.c - a.c || a.i - b.i).map(x => x.i); }


/* === 31-level.js === */
/* ---------- Kids level screen: Snack Station (notes/kids/SPEC-KIDS.md 2.8, 4.1-4.10, 4.13, 5, 7.2, 7.3, 8.4) ----------
   go('level', {pid}) plays the level of that planet. The rules are 30-sim.js's (newLevel, pending, answer, place,
   upgrade, step, padOrder); this file is the screen around them. Part 1 (B-K6): the HUD, the canvas and its taps
   (pads, the robot menu, the upgrade bubble), the robots and aliens as they move, the frame loop, pause and page hide,
   the host too small to play, the tutorial and the building hints. Part 2 (B-K7): the captain's calls, the map
   orders, the combo, the boss, the result cards, mercy, the rewards and the test hook's boom.

   The layout (2.8, 7.2; notes/kids/tools/layout.js): the column is min(W, 540) wide; a 56 px HUD, then the canvas.
   cell = floor(min(W / 8, (H - HUD) / 13)); when the 56 px HUD leaves a cell under 32 the HUD is 44 px; when even that
   leaves a cell under 32 the level does not run: it stays paused with one 64 px "\u2b05 Map" in the top-left corner (back
   to the Star Map, nothing saved) over the turn-upright picture when the host is wider than tall, else over the
   level's map, still and dimmed. It goes on by itself when the host is big enough again. The 8 x 13 grid is centred
   in the canvas (margins mx, my).
   HUD: "\ud83c\udf69 10" (snacks left), one dot per wave (filled when the wave starts) and a little alien face for the boss,
   "\u26a1 70" (energy), "\u23f8" (aria-label "Pause", 44 x 44). In a column under 380 px (kd-lv-narrow) the dots are 8 px with
   4 px gaps and the boss face 14 px, so 7 waves fit at 320 px with a 3-digit energy.
   Taps on the map (7.3) are hit discs: the nearest pad (free or with a robot) whose centre is within
   max(22, 0.7 x cell) px. A free pad opens the robot menu (one 64 px button per robot open on this planet, its
   drawing and "\u26a120" / "\u26a130" / "\u26a125"; greyed while the energy does not cover it) above the pad, or below it when there
   is no room above (always for the pads in rows 0-1), kept inside the canvas sideways; a placed robot without its upgrade opens one bubble "\u2b06 \u26a125".
   A tap anywhere else closes it (on another pad: that pad's menu opens instead; the HUD or the menu's own edge: a
   capture listener on the screen's box). Robots never move, are never sold,
   take one upgrade each.
   Pads glow while the energy covers the cheapest robot open on this planet.
   The hand (\ud83d\udc46, a DOM element over the canvas; data-at names what it points at: "pad n", "robot n", "menu <kind>",
   "sweep"):
     tutorial    planet 1's first level until f.t1 (set at the first win of planet 1): newLevel(..., {tutorial: true})
                 holds the game until 2 robots stand; the hand points at padOrder's first free pad, then, with the menu
                 open, at the Bubble Bot's button, then at the next free pad. A lost first level shows it again.
     nudge       every level: when for NUDGE_AFTER = 10 s of game time in a row a pad is free, the energy covers the
                 cheapest open robot and an alien is on the map, with no robot placed, the hand points at padOrder's
                 first free pad; it goes when a robot is placed (and the count starts again) or the conditions end.
                 On a retry after a loss (mercy, 4.9) it waits NUDGE_RETRY = 5 s. The same rule as level_sim.js's
                 drive(), which measured G8 with it.
     upgrade     once per level: when no pad is free and the energy covers the upgrade of the first robot (placement
                 order) that has none, the hand points at that robot until it is upgraded or 6 s of game time pass.
     new robot   on planets 2 and 4 (Tickle Bot, Lullaby Bot), the first time the menu opens on that planet (memory
                 only), the new robot's button bounces under the hand.
     sweep       the first map order ever (f.o1 not set): while the captain says the word a second time the hand
                 passes once over all the bubbles, left to right, at an even speed (max(1.2 s, the word's clip)); with
                 reduced motion it stands still over each bubble in turn. f.o1 is set when that order closes.
   Pause (4.10): "\u23f8", Escape or a page hide (api.on('hide'); 20-ui.js has already stopped the sound): the simulation
   does not step; a card with "Paused", one big "\u25b6 Play" (api.unlock() first, then the game goes on) and a small
   "\u2b05 Map" in its top-left corner (leave the level, nothing saved; word stars earned in its calls stay).

   Questions (4.5, 4.6): calls and map orders are one list in time order; the k-th (0-based) asks QP.levelWord(pid, k,
   the words already asked in this level) (24-play.js: even k a word of this planet, odd k the first review word of
   another planet), never a word twice in a level; its pictures are QP.options (3.3: 2 for a word with 0 stars, else
   3). A question counts as asked today when it opens (3.5), and a right first tap is ST.right (3.4), as in Play.
   While one is open the game stands (no steps) and the robot menu is closed.
     call        a panel slides up from the bottom of the canvas (16 + 56 + 12 + picture + 24 px; the picture is
                 Play's 3-picture size of 7.2, also for 2): the captain, a 56 px speaker ("Hear it again"), the
                 pictures on white tiles. The captain says "\u05d0\u05b5\u05d9\u05e4\u05b9\u05d4?" + the word. Play's answer rules: right first tap
                 -> the picture bounces, [praise, word], "+\u26a115" flies to the energy; a wrong tap -> it shakes, dims and
                 is disabled, ["\u05db\u05b4\u05bc\u05de\u05b0\u05e2\u05b7\u05d8!", word]; after 2 wrong (3 pictures) or 1 (2) the right one glows; right later
                 -> ["\u05e0\u05b8\u05db\u05d5\u05b9\u05df!", word], "+\u26a15". The call before the boss gives the Giggle Balloon instead (no "+\u26a1").
     order       the HUD row turns into the captain and a 44 px speaker (and "\u23f8"); the bubbles sit on the path at the
                 sim's slots (s0, s0 + 3, s0 + 6 cells of path), each a white disc of min(84, 1.6 cell) px with the
                 picture, moved down (or in) just enough to stay inside the canvas; the right picture in the sim's
                 right slot; a word with 0 stars gets 2 bubbles at slots 0 and 2, the right one at the sim's slot when
                 it is 0 or 2, else at 0 or 2 by a coin (Math.random). A tap selects the nearest bubble whose centre is
                 within 32 px (2.8, 7.3: a hit disc of 64 whatever the drawn size). The bubbles pop in (0.28 s;
                 with reduced motion they appear). Wrong: it wobbles and dims, ["\u05db\u05b4\u05bc\u05de\u05b0\u05e2\u05b7\u05d8!", word]; after 2 wrong (3)
                 or 1 (2) the right one glows, pulsing (steady with reduced motion). Right: it hops and sparkles (with
                 reduced motion a yellow ring around it for 0.6 s, 2.11) and the power-up lands at that bubble's slot
                 (answer(G, firstTry, slot)): after wave 3 a Giggle Cloud, after wave 5 a Jelly Puddle.
   The answer is given to the sim at the right tap (the energy or the power-up lands at once); the panel or the
   bubbles go once the feedback say has ended (1.2 s at least, 5 s at most), and the game goes on. A pause or a hide
   while it waits keeps the question up; "\u25b6 Play" closes it. Keys (8.5): 1-3 pick picture or bubble 1-3 (bubbles in
   slot order); r / R replays the word; Enter and Space replay it when no button has the focus.
   A host too small to play (2.8) while a question is open: the level does not run, so the call panel is hidden
   (00-kids.css .kd-lv-small), the bubbles are not drawn, and no tap, key or speaker answers or replays it; an
   answered question waiting to close waits too. It comes back unchanged when the host is big enough again.
   No sound (6.3, 6.7): with api.audio() false, or when a say resolves "mute", the Hebrew and the transliteration show
   beside the captain (the panel's top row, the order's HUD row).
   Combo (4.7): the sim counts it; at its third first-try right in a row it gives every alien 3 giggles (event
   'combo'); when that question closes the captain says "\u05d5\u05b7\u05d5\u05d0\u05d5!", the 'wave' effect plays and a rainbow ring sweeps
   the map from the ship (with reduced motion the map flashes softly once). Nothing shows the count.
   Boss (4.8): as Big Muncho leaves the ship, "\u05d7\u05b7\u05d9\u05b0\u05d6\u05b8\u05e8 \u05d2\u05b8\u05bc\u05d3\u05d5\u05b9\u05dc!" and the 'boss' effect. The Giggle Balloon (a big soap
   bubble) waits over the canvas from the boss call and floats to the boss and pops into giggles (the sim gave it its
   12 or 4 giggles). When the boss fills with giggles it dances for 1 s, saying nothing, then floats home while the
   captain says "\u05dc\u05b0\u05d4\u05b4\u05ea\u05b0\u05e8\u05b8\u05d0\u05d5\u05b9\u05ea!".
   The end (4.9): the result is decided and saved the frame G.done is first seen (settle(), even if a pause or a hide
   follows before the card: the level has ended, so the pause card's "\u2b05 Map" then keeps it and shows the new
   sticker card first, as the end card's buttons do); the card follows when the game is not paused. Won (snacks >= 1): the stars by snacks
   left (8-10: 3, 5-7: 2, 1-4: 1), REW.win (25-stickers.js: the best stars, the planet's sticker at its first win, the
   next planet open, the rare sticker after a 3-star win at 1 in 4), f.t1 at a win of planet 1, the losses in a row
   cleared; the 'win' effect and "\u05d4\u05b7\u05d7\u05b2\u05d8\u05b4\u05d9\u05e4\u05b4\u05d9\u05dd \u05d1\u05b0\u05bc\u05d8\u05d5\u05bc\u05d7\u05b4\u05d9\u05dd!" (spoken only); the card: \u2605 / \u2606, "Next \u27a1" (big: the next
   planet, or the Star Map after the last), "\u21bb Again", "\u2b05 Map"; whichever is tapped, the new-sticker card shows
   first when the win earned a sticker (go('sticker', {list, to})). On 1 win in 4 (REW.dance) the aliens dance on
   their ship for 3 s to the 'dance' tune, 1.8 s after the card shows. The card waits for the boss's float home
   (2.4 s at most). Lost (snacks 0): the aliens throw a snack party around the pantry (the 'party' effect; they
   dance with the snacks), and 1.2 s later "\u05e2\u05d5\u05b9\u05d3 \u05e4\u05b7\u05bc\u05e2\u05b7\u05dd!" (spoken only) and a card with "\u21bb Again" (first, big) and
   "\u2b05 Map". No sad face, no word.
   Mercy (4.9): a lost level adds 1 to the planet's losses in a row (memory only; a win clears it); the next try
   starts with +20 energy per loss, at most +40, and its nudge waits 5 s.
   The frame loop (4.13, 8.4): requestAnimationFrame with a fixed-step accumulator (1/30 s, at most 8 steps a frame, the
   rest dropped, so a long frame never makes the aliens jump further); before each step pending(): a due call or order
   opens and the game stands; no steps while paused, hidden, too small, during a question or over; any throw ->
   api.fail. Each frame drains G.ev (30-sim.js's event list) into what is drawn and heard: a robot's hit (its bubble,
   feathers or notes for 0.2 s; the pop, tickle or hum effect), an alien home (a giggling bubble floating up to the
   ship, 1.2 s; the giggle effect), a snack grabbed (the alien floats back to the ship with it; the grab effect), the
   wave dots, the boss, the balloon, the combo, the end.
   What the screen adds to G (4.13: what the game needs to draw, no rule changed): G.ui = {words: the level's asked
   words in order, open: the open question {kind, boss, id, opts, right (an order's slot), misses, glow, done,
   bubbles: [{slot, id, x, y, d, miss}] in canvas CSS px, t0: its open time (performance.now)} or null}; the test hook reads
   it through level().
   The level's seed: one rng (00-core.js mulberry32) per level, seeded from Math.random() (the test hook's seed() sets
   the next one). */

let LV = null;     // the running level: {G, the screen's state}, or null
let CV = null;     // the level's <canvas>
let CTX = null;    // its 2d context
let RAF = 0;       // the frame loop's requestAnimationFrame id, 0 when stopped

const NUDGE_AFTER = 10, NUDGE_RETRY = 5;     // s of game time (4.3, 4.11); level_sim.js's drive() uses the same
const HINT_S = 6;                            // s the upgrade hint shows at most (4.3)
const LV_MINCELL = 32, LV_COLMAX = 540;      // 2.8, 7.2, 7.5
const LV_NARROW = 380;                       // a column narrower than this gets the HUD's small wave dots (B-K6-C1)
const LV_MAXSTEPS = 8;                       // steps a frame at most (4.13)
const MENU_BTN = 64, MENU_UP_W = 96, MENU_GAP = 8, MENU_PAD = 8, MENU_OFF = 6, MENU_EDGE = 4;   // 2.8, 7.2 (224 x 80 for 3)
const PUFF_MS = 200, FLOAT_MS = 1200;        // a robot's hit drawn flying; an alien floating home (2.11)
const Q_RIGHT_MS = 1200, Q_WAIT_MS = 5000;   // a question stays at least this long after the right tap, and at most this long for its say
const Q_OUT_MS = 260;                        // the call panel sliding away
const BUB_MAX = 84, BUB_K = 1.6, BUB_HIT = 32;   // map-order bubbles: drawn min(84, 1.6 cell); hit radius 32 whatever the drawn size (2.8, 7.3)
const BUB_IN_MS = 280, BUB_RIGHT_MS = 600;   // the bubbles popping in; the right bubble's sparkle or ring (2.11)
const SWEEP_MS = 1200;                       // the first order's hand sweep, at least
const RING_MS = 1000;                        // the Giggle Wave's ring
const BOSS_DANCE_MS = 1000, BOSS_FLOAT_MS = 1200;   // the boss home: it dances, then floats up
const END_WIN_MS = 400, END_BOSS_MS = 2400, END_LOSE_MS = 1200;   // from the end to the card
const DANCE_AT_MS = 1800, DANCE_MS = 3000;   // the alien dance after the win card (2.9, 5.3)
const BALLOON_MS = 900, POP_MS = 450;        // the Giggle Balloon floating to the boss, then popping
const LOSSES = new Map();                    // planet id -> levels lost in a row (4.9 mercy, memory only)
const NEWBOT = { 1: 'tickle', 3: 'lullaby' };   // the robot new on planets 2 and 4 (planet index: kind)
const NEWBOT_SEEN = new Set();               // planet indexes whose robot menu has opened (memory only)
const HIT_FX = { bubble: 'pop', tickle: 'tickle', lullaby: 'hum' };



/* the level's geometry for the #kd box (2.8, 7.2) */
function lvLayout() {
  const kd = $('kd');
  const W0 = (kd && kd.clientWidth) || 390, H = (kd && kd.clientHeight) || 844, W = Math.min(W0, LV_COLMAX);
  const c56 = Math.floor(Math.min(W / 8, (H - 56) / 13)), c44 = Math.floor(Math.min(W / 8, (H - 44) / 13));
  const hud = c56 >= LV_MINCELL ? 56 : 44, cell = hud === 56 ? c56 : c44, plays = cell >= LV_MINCELL;
  if (!plays) {                                 // the still map fills the whole box (no HUD)
    const c = Math.max(4, Math.floor(Math.min(W / 8, H / 13)));
    return { W, H, W0, hud: 0, ch: H, cell: c, plays, wide: W0 > H, mx: Math.floor((W - 8 * c) / 2), my: Math.floor((H - 13 * c) / 2) };
  }
  const ch = H - hud;
  return { W, H, W0, hud, ch, cell, plays, wide: W0 > H, mx: Math.floor((W - 8 * cell) / 2), my: Math.floor((ch - 13 * cell) / 2) };
}

/* the words of a map order's bubbles (2.12): each on a pill over the disc's bottom edge, or its top edge where the bottom
   would touch another bubble or its word, or leave the canvas; slid sideways to stay inside the canvas, or (last) by up to
   0.42 of the disc to clear a neighbour; the largest size of 15-12 px at which all of them fit. Sets b.pw = {text, fs, w, h, dx, y, up}: the pill's centre is (b.x + dx, b.y + y). */
function bubbleWords(bs, W, H, x) {
  const hits = (p, q) => Math.abs(p.cx - q.cx) < (p.w + q.w) / 2 + 1 && Math.abs(p.cy - q.cy) < (p.h + q.h) / 2 + 1;
  const onDisc = (p, b) => Math.hypot(Math.max(0, Math.abs(p.cx - b.x) - p.w / 2), Math.max(0, Math.abs(p.cy - b.y) - p.h / 2)) < b.d / 2 + 1;
  let best = null, least = Infinity;
  const ways = Math.pow(6, bs.length);           // each word: bottom or top, straight or slid left or right
  const way = (m, i) => Math.floor(m / Math.pow(6, i)) % 6;
  const order = [...Array(ways).keys()].sort((a, b) => cost(a) - cost(b) || a - b);
  function cost(m) { let c = 0; for (let i = 0; i < bs.length; i++) { const v = way(m, i); c += (v & 1) + (v > 1 ? 10 : 0); } return c; }
  for (let fs = 15; fs >= PIC_MIN && least > 0; fs--) {
    for (const m of order) {
      if (!least) break;
      const ps = bs.map((b, i) => {
        const text = picWord('word', b.id), h = fs + 3, v = way(m, i), up = !!(v & 1), slide = [0, -0.42, 0.42][v >> 1] * b.d;
        let tw = text.length * fs * 0.6;
        if (x) { x.font = PIC_FONT(fs); tw = x.measureText(text).width; }
        const w = Math.ceil(tw) + 10, y = (up ? -1 : 1) * (b.d / 2 - 9 + h / 2);
        const cx = Math.max(w / 2 + 1, Math.min(W - w / 2 - 1, b.x + slide));
        return { text, fs, w, h, dx: cx - b.x, y, up, cx, cy: b.y + y };
      });
      let bad = 0;
      ps.forEach((p, i) => {
        if (p.cy - p.h / 2 < 0 || p.cy + p.h / 2 > H) bad += 3;
        bs.forEach((b, j) => { if (j !== i && onDisc(p, b)) bad++; if (j > i && hits(p, ps[j])) bad += 2; });
      });
      if (bad < least) { least = bad; best = ps; }
    }
  }
  bs.forEach((b, i) => { const p = best[i]; b.pw = { text: p.text, fs: p.fs, w: p.w, h: p.h, dx: p.dx, y: p.y, up: p.up }; });
  return least;
}

const starsFor = snacks => (snacks >= 8 ? 3 : snacks >= 5 ? 2 : snacks >= 1 ? 1 : 0);   // 4.9

SCREENS.level = (box, args) => {
  const pi = planetIndex(args.pid);
  if (pi < 0) { box.append(UI.top(UI.btn('\u2b05 Map', () => go('map'), { cls: 'kd-tomap' }))); return null; }
  const pid = args.pid, gen = GEN;
  const losses = LOSSES.get(pid) || 0;
  const tut = pi === 0 && !ST.flag('t1');
  let seed = Math.floor(Math.random() * 4294967296) >>> 0;
  
  const G = newLevel(pi, { rng: rng(seed), bonus: Math.min(K.MERCY_MAX, K.MERCY * losses), tutorial: tut });
  G.ui = { words: [], open: null };
  const lv = {
    pid, pi, G, gen, seed, tut, retry: losses > 0,
    order: padOrder(pi), cheap: Math.min(...G.kinds.map(k => K.ROBOTS[k].cost)),
    L: null, dpr: 1, reduced: UI.reduced(),
    paused: false, over: false, q: null, menu: null,
    idle: 0, nudge: false, nR: 0, hint: null, hintDone: false,
    acc: 0, last: 0, puffs: [], floats: [], waveN: 0, boss: false, shown: '',
    used: new Set(), qn: 0, ringDue: false, ring: null, balloon: null, bossFloat: null,
    party: 0, endAt: 0, settled: false, won: false, stars: 0, rew: null, danceAt: 0, danced: false,
  };
  LV = lv;

  /* the HUD (2.8); during a map order its row turns into the captain and a speaker (ordBar) */
  const snacksEl = el('span', { class: 'kd-hud-n kd-snacks' });
  const energyEl = el('span', { class: 'kd-hud-n kd-energy' });
  const sign = (e, k) => el('span', { class: 'kd-hudc' }, [e, UI.word(picWord('hud', k), 13)]);   // the number over its word (2.12)
  const waves = el('span', { class: 'kd-waves', 'aria-hidden': 'true' });
  for (let w = 0; w < G.waves; w++) waves.append(el('i', { class: 'kd-wd' }));
  const bossDot = el('i', { class: 'kd-wd kd-bossdot' }, [el('span', { class: 'kd-ic' }, '\ud83d\udc7d'), UI.word(picWord('hud', 'boss'), 13)]);
  waves.append(bossDot);
  const ordCap = UI.captain(40);
  const ordSpk = UI.speaker({ size: 44, aria: 'Hear it again', say: slow => replay(slow) });
  const ordLine = el('div', { class: 'kd-qline', 'aria-live': 'polite' });
  const ordBar = el('div', { class: 'kd-ordbar' }, [ordCap, ordSpk, ordLine]);
  const pauseBtn = UI.btn([el('span', { class: 'kd-ic' }, '\u23f8'), UI.word(picWord('ui', 'pause'), 13)], () => pause(), { cls: 'kd-pausebtn', aria: 'Pause' });
  const hud = el('div', { class: 'kd-hud' }, [sign(snacksEl, 'snacks'), waves, sign(energyEl, 'energy'), ordBar, pauseBtn]);
  /* the canvas, and the layer over it (the robot menu, the hand) */
  const cv = el('canvas', { class: 'kd-lv-cv', 'aria-hidden': 'true' });
  const hand = el('span', { class: 'kd-lv-hand', 'aria-hidden': 'true' }, '\ud83d\udc46');
  const tapWord = UI.word(picWord('ui', 'tap'), 13);   // the hand's word where it points at the map (2.12)
  tapWord.classList.add('kd-lv-tap');
  const layer = el('div', { class: 'kd-lv-layer' }, [tapWord, hand]);
  const smallMap = UI.btn('\u2b05 Map', () => go('map'), { cls: 'kd-lv-map' });
  const stage = el('div', { class: 'kd-stage' }, [cv, layer, smallMap]);
  /* the pause card (4.10) and the end cards */
  const over = el('div', { class: 'kd-lv-over' });
  box.append(hud, stage, over);
  CV = cv; CTX = cv.getContext('2d');

  const live = () => gen === GEN && LV === lv;
  const freePads = () => lv.order.filter(i => !G.robots.some(r => r.pad === i));
  const padXY = i => { const p = G.M.pads[i], L = lv.L; return [L.mx + (p[0] + 0.5) * L.cell, L.my + (p[1] + 0.5) * L.cell]; };
  const playing = () => !!lv.L && lv.L.plays && !lv.paused && !lv.over;

  /* ---- layout: on open and on every resize ---- */
  function layout() {
    const L = lvLayout();
    lv.L = L;
    box.classList.toggle('kd-lv-small', !L.plays);
    box.classList.toggle('kd-lv-narrow', L.W < LV_NARROW);   // the HUD's smaller wave dots (00-kids.css)
    box.setAttribute('data-plays', L.plays ? (L.hud === 56 ? 'hud56' : 'hud44') : L.wide ? 'upright' : 'still');
    hud.style.height = L.hud + 'px';
    const dpr = DPR();
    lv.dpr = dpr;
    cv.style.width = L.W + 'px'; cv.style.height = L.ch + 'px';
    cv.width = Math.max(1, Math.round(L.W * dpr)); cv.height = Math.max(1, Math.round(L.ch * dpr));
    closeMenu();
    if (lv.q) { if (lv.q.kind === 'order') bubbleGeom(lv.q); else callSizes(lv.q); syncUi(); }
    showOver();
    if (L.plays && !lv.paused && lv.q && lv.q.closeDue) closeQ(lv.q);   // answered while the host was too small (2.8)
    if (CTX && !L.plays && !L.wide) {           // the still map is drawn once (2.8: no aliens, nothing moving)
      CTX.setTransform(dpr, 0, 0, dpr, 0, 0);
      LD.map(CTX, L, G.M, G.M.pads, KW.pantry || [], G.snacks);
      LD.dim(CTX, L.W, L.ch);
    }
    lv.shown = null;
    drawHand();
  }

  /* ---- the HUD ---- */
  let hudKey = '';
  function drawHud() {
    const k = G.snacks + '|' + G.energy + '|' + lv.waveN + '|' + lv.boss;
    if (k === hudKey) return;
    hudKey = k;
    snacksEl.textContent = '\ud83c\udf69 ' + G.snacks;
    energyEl.textContent = '\u26a1 ' + G.energy;
    [...waves.children].forEach((d, i) => d.classList.toggle('on', i < G.waves ? i < lv.waveN : lv.boss));
    if (lv.menu) menuState();
  }

  /* ---- the robot menu and the upgrade bubble (2.8) ---- */
  function closeMenu() {
    const m = lv.menu;
    if (!m) return;
    lv.menu = null;
    for (const c of m.el.querySelectorAll('canvas')) { c.width = 0; c.height = 0; }
    m.el.remove();
    lv.shown = null;
  }
  function placeMenu(m, pad, w) {
    const L = lv.L, p = G.M.pads[pad], cx = L.mx + (p[0] + 0.5) * L.cell, top = L.my + p[1] * L.cell, h = MENU_BTN + 2 * MENU_PAD;
    let y = top - MENU_OFF - h, below = false;
    if (p[1] <= 1 || y < 0) { y = top + L.cell + MENU_OFF; below = true; }   // rows 0-1: below (2.8)
    const x = Math.max(MENU_EDGE, Math.min(L.W - MENU_EDGE - w, Math.round(cx - w / 2)));
    m.style.left = x + 'px'; m.style.top = Math.round(y) + 'px'; m.style.width = w + 'px';
    if (below) m.classList.add('kd-below');
  }
  function openMenu(pad) {
    const kinds = G.kinds, btns = {};
    const m = el('div', { class: 'kd-menu', 'data-pad': pad });
    let newbot = null;
    if (NEWBOT[lv.pi] && kinds.includes(NEWBOT[lv.pi]) && !NEWBOT_SEEN.has(lv.pi)) { NEWBOT_SEEN.add(lv.pi); newbot = NEWBOT[lv.pi]; }
    for (const kind of kinds) {
      const icon = LD.robotIcon(el('canvas', { 'aria-hidden': 'true' }), kind, 27);
      const b = UI.btn([icon, UI.word(picWord('robot', kind), 14), el('span', { class: 'kd-rb-c' }, '\u26a1' + K.ROBOTS[kind].cost)], () => pick(pad, kind), { cls: 'kd-rb' + (kind === newbot ? ' kd-newbot' : '') });
      b.setAttribute('data-kind', kind);
      btns[kind] = b;
      m.append(b);
    }
    placeMenu(m, pad, kinds.length * MENU_BTN + (kinds.length - 1) * MENU_GAP + 2 * MENU_PAD);
    layer.append(m);
    lv.menu = { el: m, pad, kind: 'build', btns, newbot };
    menuState();
    lv.shown = null;
  }
  function openUp(pad) {
    const r = G.robots.find(x => x.pad === pad);
    if (!r || r.lv !== 1) return;
    const b = UI.btn(['\u2b06 \u26a1' + K.ROBOTS[r.kind].up, UI.word(picWord('ui', 'up'), 16)], () => doUp(pad), { cls: 'kd-rb kd-upb' });
    b.setAttribute('data-up', String(pad));
    const m = el('div', { class: 'kd-menu kd-upm', 'data-pad': pad }, b);
    placeMenu(m, pad, MENU_UP_W + 2 * MENU_PAD);
    layer.append(m);
    lv.menu = { el: m, pad, kind: 'up', btns: { up: b }, newbot: null };
    menuState();
    lv.shown = null;
  }
  function menuState() {                        // greyed while the energy does not cover it (2.8)
    const m = lv.menu;
    if (!m) return;
    for (const k of Object.keys(m.btns)) {
      const r = m.kind === 'up' ? G.robots.find(x => x.pad === m.pad) : null;
      const cost = m.kind === 'up' ? (r ? K.ROBOTS[r.kind].up : Infinity) : K.ROBOTS[k].cost;
      const off = G.energy < cost;
      m.btns[k].classList.toggle('kd-off', off);
      if (off) m.btns[k].setAttribute('aria-disabled', 'true'); else m.btns[k].removeAttribute('aria-disabled');
    }
  }
  function pick(pad, kind) {
    if (!live() || !playing() || lv.q) return;
    if (!place(G, pad, kind)) return;           // not enough energy (greyed): the menu stays
    FX.play('place');
    lv.nR = G.robots.length; lv.idle = 0; lv.nudge = false;
    closeMenu();
    drawHud(); drawHand();
  }
  function doUp(pad) {
    if (!live() || !playing() || lv.q) return;
    if (!upgrade(G, pad)) return;
    FX.play('up');
    if (lv.hint && lv.hint.pad === pad) { lv.hint = null; lv.hintDone = true; }
    closeMenu();
    drawHud(); drawHand();
  }
  function padAt(x, y) {                        // the nearest pad whose centre is within max(22, 0.7 cell) (7.3)
    const R = Math.max(22, 0.7 * lv.L.cell);
    let best = -1, bd = Infinity;
    G.M.pads.forEach((p, i) => { const [cx, cy] = padXY(i), d = Math.hypot(x - cx, y - cy); if (d <= R && d < bd) { bd = d; best = i; } });
    return best;
  }
  ON(box, 'click', e => {                       // capture (2.8): a tap anywhere but the canvas or a robot button closes the menu
    if (!live() || !lv.menu) return;
    const t = e.target;
    if (t === cv || (t && t.closest && t.closest('.kd-menu button'))) return;   // the canvas handler and the buttons decide
    closeMenu(); drawHand();
  }, true);
  ON(cv, 'click', e => {
    if (!live() || !playing()) return;
    const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    if (lv.q) {                                 // a map order's bubbles take the taps on the map; a call takes none here
      const Q = lv.q;
      if (Q.kind === 'order' && !Q.done) { const bb = bubbleAt(Q, x, y); if (bb) tapBubble(Q, bb); }
      return;
    }
    const hit = padAt(x, y), had = lv.menu;
    closeMenu();
    if (hit < 0 || (had && had.pad === hit)) { drawHand(); return; }
    const r = G.robots.find(q => q.pad === hit);
    if (!r) { FX.play('tap'); openMenu(hit); } else if (r.lv === 1) { FX.play('tap'); openUp(hit); }
    drawHand();
  });

  /* ---- the hand (2.8, 4.3, 4.6) ---- */
  function handTarget() {
    if (!lv.L || !lv.L.plays || lv.paused || lv.over || lv.q) return null;
    const m = lv.menu;
    if (lv.tut && G.robots.length < 2) {
      if (m && m.kind === 'build' && m.btns.bubble) return { at: 'menu bubble', el: m.btns.bubble };
      if (m) return null;
      const f = freePads()[0];
      return f === undefined ? null : { at: 'pad ' + f, pad: f };
    }
    if (m && m.newbot && m.btns[m.newbot]) return { at: 'menu ' + m.newbot, el: m.btns[m.newbot] };
    if (m) return null;
    if (lv.hint) return { at: 'robot ' + lv.hint.pad, pad: lv.hint.pad };
    if (lv.nudge) { const f = freePads()[0]; if (f !== undefined) return { at: 'pad ' + f, pad: f }; }
    return null;
  }
  function sweepAt(Q, now) {                    // the first order's sweep: where the hand is now, or null when it is over
    const s = Q.sweep;
    if (!s || !lv.L || !lv.L.plays || lv.paused || lv.over) return null;
    const p = (now - s.t0) / s.dur;
    if (p < 0) return null;
    if (p >= 1) { Q.sweep = null; return null; }
    const pts = Q.bubbles.slice().sort((a, b) => a.x - b.x).map(b => [b.x, b.y]);
    if (lv.reduced) return pts[Math.min(pts.length - 1, Math.floor(p * pts.length))];   // still over each in turn (2.11)
    const seg = [];
    let tot = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    let at = p * tot;
    for (let i = 0; i < seg.length; i++) {
      if (at <= seg[i] || i === seg.length - 1) { const t = seg[i] ? Math.min(1, at / seg[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]; }
      at -= seg[i];
    }
    return pts[0];
  }
  function drawHand() {
    const Q = lv.q;
    if (Q && Q.sweep) {
      const at = sweepAt(Q, performance.now());
      if (at) {
        lv.shown = 'sweep';
        hand.style.left = Math.round(at[0] - 14) + 'px'; hand.style.top = Math.round(at[1] + 4) + 'px';
        tapWord.style.display = 'none';
        hand.setAttribute('data-at', 'sweep');
        hand.style.display = 'block';
        return;
      }
    }
    const t = handTarget(), key = t ? t.at : '';
    if (key === lv.shown) return;
    lv.shown = key;
    tapAt(t);
    if (!t) { hand.style.display = 'none'; hand.removeAttribute('data-at'); return; }
    let x, y;
    if (t.el) {
      const sb = stage.getBoundingClientRect(), b = t.el.getBoundingClientRect();
      x = b.left - sb.left + b.width / 2; y = b.top - sb.top + b.height - 3;   // the fingertip on the button's lower edge: its word and price stay clear
    } else { const c = padXY(t.pad); x = c[0]; y = c[1] + lv.L.cell * 0.12; }
    hand.style.left = Math.round(x - 14) + 'px'; hand.style.top = Math.round(y) + 'px';
    hand.classList.toggle('kd-under', !!t.el);
    hand.setAttribute('data-at', t.at);
    hand.style.display = 'block';
  }

  function tapAt(t) {                           // "Tap": on the free pad, over the hand; for a robot, above it (or under the hand)
    if (!t || t.el) { tapWord.style.display = 'none'; return; }
    const c = padXY(t.pad), k = lv.L.cell, free = !G.robots.some(r => r.pad === t.pad);
    let y = c[1] - k * 0.5;
    if (!free) { y = c[1] - k * 0.72 - 16; if (y < 0) y = c[1] + k * 0.12 + 28; }
    tapWord.style.left = Math.round(c[0]) + 'px'; tapWord.style.top = Math.round(y) + 'px';
    tapWord.setAttribute('data-on', free ? 'pad' : 'robot');
    tapWord.style.display = 'block';
  }

  /* after each step: the building nudge and the upgrade hint (4.3), counted in game time as drive() does */
  function afterStep() {
    if (G.robots.length !== lv.nR) { lv.nR = G.robots.length; lv.idle = 0; lv.nudge = false; }
    if (!lv.tut || G.robots.length >= 2) {
      const ok = freePads().length > 0 && G.energy >= lv.cheap && G.aliens.length > 0;
      if (!ok) { lv.idle = 0; lv.nudge = false; }
      else if (!lv.nudge && (lv.idle += K.STEP) >= (lv.retry ? NUDGE_RETRY : NUDGE_AFTER) - 1e-9) lv.nudge = true;
    }
    if (lv.hintDone) return;
    if (lv.hint) {
      const r = G.robots.find(x => x.pad === lv.hint.pad);
      if (!r || r.lv !== 1 || G.t - lv.hint.t0 >= HINT_S - 1e-9) { lv.hint = null; lv.hintDone = true; }
    } else if (!freePads().length) {
      const r = G.robots.find(x => x.lv === 1);
      if (r && G.energy >= K.ROBOTS[r.kind].up) lv.hint = { pad: r.pad, t0: G.t };
    }
  }

  /* ---- calls and map orders (4.5-4.7) ---- */
  function syncUi() {                           // G.ui: what the screen shows of the questions (4.13; the test hook reads it)
    const Q = lv.q;
    G.ui = {
      words: lv.used.size ? [...lv.used] : [],
      open: Q ? { kind: Q.kind, boss: Q.boss, id: Q.id, opts: Q.opts.slice(), right: Q.kind === 'order' ? Q.right : null, misses: Q.misses, glow: Q.glow, done: Q.done, t0: Q.t0,
        bubbles: Q.bubbles ? Q.bubbles.map(b => ({ slot: b.slot, id: b.id, x: b.x, y: b.y, d: b.d, miss: b.miss, pw: b.pw })) : null } : null,
    };
  }
  function openQ(q) {                           // a call or an order is due: the game stands (2.8, 4.5, 4.6)
    closeMenu();
    const k = lv.qn++;
    const id = QP.levelWord(pid, k, lv.used);
    if (!id || !word(id)) { answer(G, false); return; }      // no word left to ask (never with 4.5's word counts): skip it
    lv.used.add(id);
    QP.asked(id);
    const Q = { kind: q.kind, boss: !!q.boss, fx: q.fx || null, id, w: word(id), opts: QP.options(id), misses: 0, first: true,
      done: false, closeDue: false, glow: false, right: null, bubbles: null, btns: null, el: null, cap: null, line: null, sweep: null, o1: false, t0: performance.now() };
    lv.q = Q;
    if (Q.kind === 'call') showCall(Q); else showOrder(Q, q);
    let audio = true;
    try { audio = !!API.audio(); } catch (e) { audio = false; }
    if (!audio) qLine(Q, true);
    const where = AU.sayFrame('where', Q.w);
    const said = speak(Q, where, [voiceLine('where'), Q.w.he]);
    if (Q.o1) {                                 // the first order ever: the word a second time, with the hand's sweep
      said.then(r => {
        if (lv.q !== Q || Q.done || !live() || lv.paused || r.cut) return;
        Q.sweep = { t0: performance.now(), dur: Math.max(SWEEP_MS, AU.ms(Q.w.he, false)) };
        speak(Q, AU.sayWord(Q.w), [Q.w.he]);
        drawHand();
      });
    }
    syncUi();
    lv.shown = null;
    drawHand();
  }
  /* every say of a question: the captain talks while it plays; its result decides the no-sound line (6.3) */
  function speak(Q, p, texts) {
    let ms = 0;
    for (const t of texts) if (t) ms += AU.ms(t, false);
    const cap = Q.kind === 'call' ? Q.cap : ordCap;
    if (cap) cap.talk(ms);
    return p.then(r => {
      if (lv.q === Q && live()) { if (r.mute) qLine(Q, true); else if (r.ok && Q.muted) qLine(Q, false); }
      return r;
    });
  }
  function qLine(Q, on) {                       // the Hebrew and the transliteration beside the captain when there is no sound
    const line = Q.kind === 'call' ? Q.line : ordLine;
    if (!line) return;
    line.textContent = '';
    Q.muted = !!on;
    if (on) line.append(UI.he(Q.w.he), UI.tr(Q.w.tr));
    line.classList.toggle('on', !!on);
  }
  function replay(slow) {
    const Q = lv.q;
    if (!Q || Q.done || !live() || !playing()) return false;
    speak(Q, AU.sayWord(Q.w, slow), [Q.w.he]);
    return true;
  }
  function callSize() { return playSizes().p3; }   // 7.2: the call panel's pictures, Play's 3-picture size
  function callSizes(Q) {
    if (!Q.btns) return;
    const s = playSizes(), size = s.p3;
    Q.pics.style.gap = s.gap + 'px';
    Q.btns.forEach((b, i) => {
      UI.retile(b, word(Q.opts[i]).emoji, size);
    });
  }
  function showCall(Q) {
    const size = callSize(), s = playSizes();
    Q.cap = UI.captain(56);
    const spk = UI.speaker({ size: 56, aria: 'Hear it again', say: slow => replay(slow) });
    Q.line = el('div', { class: 'kd-qline', 'aria-live': 'polite' });
    Q.btns = Q.opts.map((oid, i) => {
      const b = UI.btn(UI.tile(word(oid).emoji, size, picWord('word', oid)), () => tapCall(Q, i), { cls: 'kd-picb kd-in', aria: 'Picture ' + (i + 1), sound: false });
      b.style.width = size + 'px'; b.style.height = size + 'px';
      b.setAttribute('data-word', oid);
      return b;
    });
    Q.pics = el('div', { class: 'kd-call-pics' }, Q.btns);
    Q.pics.style.gap = s.gap + 'px';
    Q.el = el('div', { class: 'kd-call', 'data-kind': Q.boss ? 'boss' : 'call' }, [el('div', { class: 'kd-call-top' }, [Q.cap, spk, Q.line]), Q.pics]);
    stage.append(Q.el);
    after(() => { for (const b of Q.btns) b.classList.remove('kd-in'); }, 320);   // the pop-in once (reduced motion: none)
  }
  function showOrder(Q, q) {
    const two = Q.opts.length === 2;
    let right = q.right;
    if (two && right === 1) right = Math.random() < 0.5 ? 0 : 2;     // 4.6: the middle slot stays empty
    const others = Q.opts.filter(x => x !== Q.id);
    Q.right = right;
    Q.bubbles = (two ? [0, 2] : [0, 1, 2]).map(s => ({ slot: s, id: s === right ? Q.id : others.shift(), p: q.slots[s], miss: false, wob: 0, x: 0, y: 0, d: 0 }));
    Q.o1 = !ST.flag('o1');
    bubbleGeom(Q);
    qLine(Q, false);
    hud.classList.add('kd-hud-ord');
    for (const b of Q.bubbles) sprite(word(b.id).emoji, LD.bubSize(b.d));   // the sprites once, before the first frame draws them
  }
  function bubbleGeom(Q) {                      // 4.6, 7.2: on the slot, moved just enough to stay inside the canvas
    const L = lv.L;
    if (!L || !Q.bubbles) return;
    const d = Math.floor(Math.min(BUB_MAX, BUB_K * L.cell));
    for (const b of Q.bubbles) {
      const x = L.mx + b.p[0] * L.cell, y = L.my + b.p[1] * L.cell;
      b.d = d;
      b.x = Math.max(d / 2, Math.min(L.W - d / 2, x));
      b.y = Math.max(d / 2, Math.min(L.ch - d / 2, y));
    }
    bubbleWords(Q.bubbles, L.W, L.ch, CTX);
  }
  function bubbleAt(Q, x, y) {
    let best = null, bd = Infinity;
    for (const b of Q.bubbles) {                // a tap on a bubble's word is a tap on the bubble (2.12)
      const p = b.pw;
      if (!b.miss && p && Math.abs(x - b.x - p.dx) <= p.w / 2 && Math.abs(y - b.y - p.y) <= p.h / 2) return b;
    }
    for (const b of Q.bubbles) {
      if (b.miss) continue;
      const d = Math.hypot(x - b.x, y - b.y);
      if (d <= BUB_HIT && d < bd) { bd = d; best = b; }
    }
    return best;
  }
  function tapCall(Q, i) {
    if (lv.q !== Q || Q.done || !live() || !playing()) return;   // playing(): not paused, not over, the host big enough (2.8)
    const b = Q.btns[i], id = Q.opts[i];
    if (!b || b.disabled) return;
    if (id === Q.id) { b.classList.add('kd-right'); rightQ(Q, b, undefined); return; }
    b.disabled = true;
    b.classList.add('kd-miss');
    UI.anim(b, 'shake');
    wrongQ(Q);
    if (Q.glow) { const r = Q.btns[Q.opts.indexOf(Q.id)]; if (r) r.classList.add('kd-hint'); }
  }
  function tapBubble(Q, bb) {
    if (lv.q !== Q || Q.done || !live() || !playing() || bb.miss) return;
    if (bb.id === Q.id) { bb.hit = performance.now(); rightQ(Q, null, bb.slot); return; }
    bb.miss = true;
    bb.wob = performance.now();
    wrongQ(Q);
  }
  function wrongQ(Q) {                          // Play's rule (2.7): ["\u05db\u05b4\u05bc\u05de\u05b0\u05e2\u05b7\u05d8!", word]; after n - 1 misses the right one glows
    Q.first = false;
    Q.misses++;
    FX.play('wrong');
    speak(Q, AU.sayFrame('almost', Q.w), [voiceLine('almost'), Q.w.he]);
    if (Q.misses >= Q.opts.length - 1) Q.glow = true;
    syncUi();
  }
  function rightQ(Q, from, slot) {
    Q.done = true;
    FX.play('right');
    let p;
    if (Q.first) {
      const earned = ST.right(Q.id);
      const praise = AU.praise();
      p = speak(Q, AU.sayFrame(praise, Q.w), [voiceLine(praise), Q.w.he]);
      if (earned > 0) FX.play('star');
    } else p = speak(Q, AU.sayFrame('right', Q.w), [voiceLine('right'), Q.w.he]);
    if (Q.kind === 'call' && !Q.boss) plusFly(from, Q.first ? K.CALL_RIGHT : K.CALL_LATER);
    answer(G, Q.first, Q.kind === 'order' ? slot : undefined);   // the energy, the balloon or the power-up lands now
    syncUi();
    drawHud();
    let n = 0;
    const next = () => { if (++n === 2) closeQ(Q); };
    after(next, Q_RIGHT_MS);
    let waited = false;
    const done = () => { if (!waited) { waited = true; next(); } };
    p.then(done, done);
    after(done, Q_WAIT_MS);
  }
  function plusFly(from, n) {                   // "+\u26a115" / "+\u26a15" flies to the energy (2.8; reduced motion: fades in there)
    if (!from) return;
    const sb = box.getBoundingClientRect(), fb = from.getBoundingClientRect(), eb = energyEl.getBoundingClientRect();
    const s = el('span', { class: 'kd-fly kd-plus', 'aria-hidden': 'true' }, '+\u26a1' + n);
    box.append(s);
    const w = s.offsetWidth || 56;
    const x0 = lv.reduced ? eb.left + eb.width / 2 : fb.left + fb.width / 2, y0 = lv.reduced ? eb.top + eb.height / 2 : fb.top + fb.height / 2;
    s.style.left = Math.round(x0 - sb.left - w / 2) + 'px'; s.style.top = Math.round(y0 - sb.top - 14) + 'px';
    s.style.setProperty('--dx', Math.round(eb.left + eb.width / 2 - x0) + 'px');
    s.style.setProperty('--dy', Math.round(eb.top + eb.height / 2 - y0) + 'px');
    after(() => s.remove(), 700);
  }
  function closeQ(Q) {                          // the panel or the bubbles go; the game goes on
    if (lv.q !== Q || !live()) return;
    if (lv.paused || !lv.L || !lv.L.plays) { Q.closeDue = true; return; }  // "\u25b6 Play", or the host big enough again, closes it
    lv.q = null;
    Q.sweep = null;
    if (Q.el) {
      const e = Q.el;
      e.classList.add('kd-out');
      after(() => { for (const c of e.querySelectorAll('canvas')) { c.width = 0; c.height = 0; } e.remove(); }, Q_OUT_MS);
    }
    if (Q.kind === 'order') { hud.classList.remove('kd-hud-ord'); qLine(Q, false); if (Q.o1) ST.setFlag('o1', 1); }
    if (lv.ringDue) {                           // the Giggle Wave (4.7)
      lv.ringDue = false;
      lv.ring = { t0: performance.now() };
      FX.play('wave');
      AU.sayLine('wow');
    }
    lv.acc = 0;
    syncUi();
    lv.shown = null;
    drawHand();
  }

  /* ---- pause (4.10) ---- */
  function pause() {
    if (!live() || lv.over || lv.paused) return;
    if (G.done) settle();                       // ended before the card: the result is kept (4.9)
    lv.paused = true;
    closeMenu();
    AU.stop();
    showOver();
    drawHand();
  }
  function resume() {                           // "\u25b6 Play": api.unlock() ran first (UI.btn unlock)
    if (!live() || !lv.paused) return;
    lv.paused = false; lv.last = 0; lv.acc = 0;
    showOver();
    if (lv.q && lv.q.closeDue) closeQ(lv.q);
    drawHand();
  }
  function showOver() {
    for (const c of over.querySelectorAll('canvas')) { c.width = 0; c.height = 0; }
    over.textContent = '';
    over.className = 'kd-lv-over';
    if (lv.over) { over.append(endCard()); over.classList.add('on', 'kd-lv-end'); return; }
    if (lv.paused && lv.L && lv.L.plays) {
      const card = UI.card([
        UI.btn('\u2b05 Map', () => thenGo(['map', {}]), { cls: 'kd-lv-pmap' }),   // mid-level: nothing saved; ended: its sticker card first
        el('h2', { class: 'kd-lv-ptitle' }, 'Paused'),
        UI.btn('\u25b6 Play', resume, { main: true, unlock: true, cls: 'kd-lv-play' }),
      ], 'kd-pause');
      over.append(card);
      over.classList.add('on', 'kd-lv-paused');
    }
  }

  /* ---- the end (4.9, 5) ---- */
  function settle() {                           // the result, decided and saved once, the frame G.done is first seen
    if (lv.settled || !G.done) return;
    lv.settled = true;
    const won = G.snacks > 0;
    lv.won = won;
    if (won) {
      lv.stars = starsFor(G.snacks);
      LOSSES.delete(pid);
      if (pi === 0) ST.setFlag('t1', 1);
      lv.rew = REW.win(pid, lv.stars);
    } else LOSSES.set(pid, (LOSSES.get(pid) || 0) + 1);
  }
  function finish(now) {                        // the card, and what is heard with it
    settle();
    lv.over = true;
    closeMenu();
    if (lv.won) {
      FX.play('win');
      AU.sayLine('safe');
      if (REW.dance()) lv.danceAt = now + DANCE_AT_MS;
    } else AU.sayLine('again');
    showOver();
    drawHand();
  }
  function thenGo(to) {                         // 2.9: a sticker the win earned shows first, then the chosen screen
    const stickers = lv.rew ? lv.rew.stickers : [];
    if (stickers.length) go('sticker', { list: stickers.slice(), to }); else go(to[0], to[1]);
  }
  function endCard() {
    const then = thenGo;
    const again = UI.btn('\u21bb Again', () => then(['level', { pid }]), { main: !lv.won, unlock: true, cls: 'kd-lv-again' });
    const toMap = UI.btn('\u2b05 Map', () => then(['map', {}]), { cls: 'kd-lv-emap' });
    let c;
    if (lv.won) {
      const nx = KW.planets[pi + 1];
      // after the very first win Next goes to the Star Map once: the Games button has just opened there, and a child who only taps Next would not meet it
      const show = pi === 0 && lv.rew && lv.rew.first && gamesOpen();
      const next = UI.btn('Next \u27a1', () => then(nx && !show ? ['planet', { pid: nx.id }] : ['map', {}]), { main: true, unlock: true, cls: 'kd-lv-next' });
      const stars = el('div', { class: 'kd-lv-stars', 'aria-hidden': 'true' }, [0, 1, 2].map(i => el('i', { class: i < lv.stars ? 'on' : '' }, i < lv.stars ? '\u2605' : '\u2606')));
      stars.append(UI.word(lv.stars + ' ' + picWord('reward', lv.stars === 1 ? 'star' : 'stars'), 14));
      c = UI.card([stars, next, el('div', { class: 'kd-lv-row' }, [again, toMap])], 'kd-lv-endcard kd-lv-win');
      c.setAttribute('data-stars', String(lv.stars));
    } else c = UI.card([again, toMap], 'kd-lv-endcard kd-lv-lose');
    c.setAttribute('data-won', lv.won ? '1' : '0');
    return c;
  }

  /* ---- events of the simulation: what is drawn and heard (4.13) ---- */
  function drain(now) {
    const ev = G.ev;
    if (!ev.length) return;
    G.ev = [];
    const snd = new Set();
    for (const e of ev) {
      if (e.e === 'wave') lv.waveN = Math.max(lv.waveN, e.w + 1);
      else if (e.e === 'boss') {                     // Big Muncho leaves the ship (4.8)
        lv.boss = true;
        snd.add('boss');
        AU.sayLine('big');
        if (lv.balloon) { lv.balloon.boss = e.a; lv.balloon.tb = now; }
      } else if (e.e === 'hit') {
        if (lv.puffs.length < 60) for (const a of (e.r.kind === 'bubble' ? e.a : e.a.slice(0, 1))) lv.puffs.push({ kind: e.r.kind, from: e.r.p, a, t0: now });
        snd.add(HIT_FX[e.r.kind]);
      } else if (e.e === 'home') {
        if (e.a.boss) lv.bossFloat = { a: e.a, from: G.M.at(e.a.s), t0: now, bye: false };   // it dances, then floats home
        else if (lv.floats.length < 40) lv.floats.push({ a: e.a, from: G.M.at(e.a.s), t0: now });
        snd.add('giggle');
      } else if (e.e === 'grab') {
        if (lv.floats.length < 40) lv.floats.push({ a: e.a, from: G.M.at(G.M.L), t0: now, snack: (KW.pantry || [])[Math.max(0, Math.min(9, G.snacks))] || '' });
        snd.add('grab');
      } else if (e.e === 'balloon') lv.balloon = { g: e.g, t0: now, boss: null, tb: 0 };
      else if (e.e === 'combo') lv.ringDue = true;   // shown and said when the question closes
      else if (e.e === 'end' && !e.won && !lv.party) { lv.party = now; snd.add('party'); }
      /* spawn, cloud: read from G; energy: the HUD; fx: G.fx */
    }
    for (const n of snd) if (n) FX.play(n);
  }

  /* ---- drawing ---- */
  function draw(now) {
    const x = CTX, L = lv.L;
    if (!x || !L) return;
    if (!L.plays) {
      if (L.wide) { x.setTransform(lv.dpr, 0, 0, lv.dpr, 0, 0); LD.upright(x, L.W, L.ch, now, lv.reduced); }
      return;                                    // the still map was drawn once by layout()
    }
    const rm = lv.reduced, c = L.cell;
    x.setTransform(lv.dpr, 0, 0, lv.dpr, 0, 0);
    LD.floor(x, L);
    LD.path(x, L, G.M);
    const glow = G.energy >= lv.cheap;
    G.M.pads.forEach((p, i) => LD.pad(x, L, p, glow && !G.robots.some(r => r.pad === i), now, rm));
    for (const f of G.fx) if (f.kind === 'puddle') { const [px, py] = LD.at(L, f.p); LD.puddle(x, px, py, K.PUDDLE.r * c, now); }
    for (const r of G.robots) { const [px, py] = LD.at(L, r.p); LD.robot(x, r.kind, px, py, 0.86 * c, r.lv, now, rm); }
    const sleepy = a => {                        // slowed by a Lullaby Bot in range (2.11)
      const p = G.M.at(a.s);
      return G.robots.some(r => r.kind === 'lullaby' && Math.hypot(p[0] - r.p[0], p[1] - r.p[1]) <= (r.lv === 2 ? K.ROBOTS.lullaby.lv2.r : K.ROBOTS.lullaby.r));
    };
    x.save();                                    // the aliens come out from behind the ship (4.2): nothing above its middle
    x.beginPath(); x.rect(0, L.my + 0.45 * c, L.W, L.ch); x.clip();
    for (const a of G.aliens.slice().sort((p, q) => p.s - q.s)) {
      const [px, py] = LD.at(L, G.M.at(a.s));
      LD.alien(x, a.kind, px, py, LD.alienSize(a.kind, c), now, { fill: a.gg / a.gmax, sleepy: sleepy(a), id: a.id });
    }
    x.restore();
    lv.puffs = lv.puffs.filter(s => now - s.t0 < PUFF_MS);
    for (const s of lv.puffs) LD.puff(x, s.kind, LD.at(L, s.from), LD.at(L, G.M.at(s.a.s)), (now - s.t0) / PUFF_MS, c);
    lv.floats = lv.floats.filter(f => now - f.t0 < FLOAT_MS);
    const shipAt = LD.at(L, [G.M.pts[0][0], 0.5]);
    for (const f of lv.floats) {
      const p = (now - f.t0) / FLOAT_MS, from = LD.at(L, f.from);
      if (f.snack) {
        const e = p * p * (3 - 2 * p);
        const full = LD.alienSize(f.a.kind, c);
        LD.alien(x, f.a.kind, from[0] + (shipAt[0] - from[0]) * e, from[1] + (shipAt[1] - from[1]) * e, full * (1 - 0.4 * p), now, { snack: f.snack, full, dance: true, id: f.a.id });
      } else LD.homeBubble(x, f.a.kind, from, shipAt, p, LD.alienSize(f.a.kind, c), now);
    }
    const bf = lv.bossFloat;                     // the boss home (4.8): it dances, saying nothing, then floats up
    if (bf) {
      const dt = now - bf.t0, from = LD.at(L, bf.from), s = LD.alienSize('boss', c);
      if (dt < BOSS_DANCE_MS) LD.alien(x, 'boss', from[0], from[1], s, now, { fill: 1, dance: !rm, id: bf.a.id });
      else if (dt < BOSS_DANCE_MS + BOSS_FLOAT_MS) {
        if (!bf.bye) { bf.bye = true; AU.sayLine('bye'); }
        LD.homeBubble(x, 'boss', from, shipAt, (dt - BOSS_DANCE_MS) / BOSS_FLOAT_MS, s, now);
      } else lv.bossFloat = null;
    }
    LD.ship(x, L, G.M, now, rm);
    if (lv.danceAt && now >= lv.danceAt && now < lv.danceAt + DANCE_MS) {   // the alien dance on the ship (2.9, 5.3)
      if (!lv.danced) { lv.danced = true; FX.play('dance'); }
      ['wobbler', 'zoomer', 'chonk'].forEach((k, i) => LD.alien(x, k, shipAt[0] + (i - 1) * 0.9 * c, shipAt[1] - 0.1 * c, LD.alienSize(k, c), now, { dance: !rm, id: 90 + i }));
    }
    LD.pantry(x, L, G.M, KW.pantry || [], G.snacks);
    if (lv.party) {                              // the lost level's snack party around the pantry (2.8)
      const pa = LD.at(L, G.M.pts[G.M.pts.length - 1]), pantry = KW.pantry || [];
      ['wobbler', 'zoomer', 'chonk', 'wobbler'].forEach((k, i) => {
        const s = LD.alienSize(k, c), ang = -Math.PI * (0.15 + 0.7 * i / 3);
        LD.alien(x, k, pa[0] + Math.cos(ang) * 1.6 * c, pa[1] + Math.sin(ang) * 1.3 * c, s, now, { snack: pantry[i % Math.max(1, pantry.length)] || '', full: s, dance: !rm, id: 70 + i });
      });
    }
    for (const f of G.fx) if (f.kind === 'cloud') { const [px, py] = LD.at(L, f.p); LD.cloud(x, px, py, K.CLOUD.r * c, now); }
    for (const f of G.fx) if (f.kind === 'puddle') { const [px, py] = LD.at(L, f.p); LD.puddleWord(x, px, py, K.PUDDLE.r * c); }
    const bl = lv.balloon;                       // the Giggle Balloon (2.11, 4.8)
    if (bl) {
      const s = 1.3 * c, home = [L.W / 2, L.ch - 1.2 * c];
      if (!bl.boss) {
        const by = home[1] + (rm ? 0 : Math.sin(now / 400) * 4);
        LD.balloon(x, home[0], by, s, now, 0);
        LD.word(x, picWord('fx', 'balloon'), home[0], by, s + 4, 15);
      }
      else {
        const dt = now - bl.tb, to = LD.at(L, G.M.at(bl.boss.s));
        if (dt < BALLOON_MS) { const e = Math.max(0, dt) / BALLOON_MS, k = e * e * (3 - 2 * e); LD.balloon(x, home[0] + (to[0] - home[0]) * k, home[1] + (to[1] - home[1]) * k, s, now, 0); }
        else if (dt < BALLOON_MS + POP_MS) LD.balloon(x, to[0], to[1], s, now, (dt - BALLOON_MS) / POP_MS);
        else lv.balloon = null;
      }
    }
    const Q = lv.q;                              // the map order's bubbles (4.6), animated as 2.11's table says
    if (Q && Q.kind === 'order' && Q.bubbles) {
      const pin = rm ? 1 : Math.max(0, Math.min(1, (now - Q.t0) / BUB_IN_MS));   // pictures appearing: pop in (reduced: appear)
      const k = pin >= 1 ? 1 : 0.3 + 0.7 * (1 + 2.2 * Math.pow(pin - 1, 3) + 1.2 * Math.pow(pin - 1, 2));   // a small overshoot
      for (const b of Q.bubbles) {
        if (Q.done && b.id !== Q.id) continue;   // answered: only the right one stays until the order closes
        let bx = b.x;
        if (b.wob && now - b.wob < 500) bx += (rm ? 0 : Math.sin((now - b.wob) / 40) * 6 * (1 - (now - b.wob) / 500));
        const by = Q.done && b.hit && !rm ? b.y - 6 * Math.sin(Math.min(1, (now - b.hit) / 400) * Math.PI) : b.y;   // a hop, at the cached size (2.11)
        const glow = Q.glow && b.id === Q.id && !Q.done;
        if (glow && !rm) {                       // the glow pulses (reduced motion: steady, LD.bubble's disc alone)
          const ph = 0.5 + 0.5 * Math.sin(now / 1200 * 2 * Math.PI);
          x.save(); x.fillStyle = 'rgba(255,209,102,' + (0.15 + 0.45 * ph).toFixed(3) + ')';
          x.beginPath(); x.arc(bx, by, b.d / 2 + 5 + 8 * ph, 0, 2 * Math.PI); x.fill(); x.restore();
        }
        if (k !== 1) { x.save(); x.translate(bx, by); x.scale(k, k); x.translate(-bx, -by); }   // the sprite keeps its one cached size
        LD.bubble(x, word(b.id).emoji, bx, by, b.d, { dim: b.miss, glow, pw: b.pw });
        if (k !== 1) x.restore();
        const rt = b.hit ? (now - b.hit) / BUB_RIGHT_MS : 1;
        if (Q.done && b.hit && rt >= 0 && rt < 1) {   // the right tap: sparkles (reduced motion: a yellow ring, 0.6 s)
          x.save();
          if (rm) { x.strokeStyle = '#ffd166'; x.lineWidth = 5; x.beginPath(); x.arc(bx, by, b.d / 2 + 4, 0, 2 * Math.PI); x.stroke(); }
          else {
            x.fillStyle = '#ffd166'; x.globalAlpha = rt < 0.6 ? 1 : (1 - rt) / 0.4;
            for (let i = 0; i < 8; i++) {
              const a = i * Math.PI / 4 + Math.PI / 8, r = b.d / 2 + 4 + 18 * rt, sx = bx + Math.cos(a) * r, sy = by + Math.sin(a) * r, z = 5 * (1 - 0.5 * rt);
              x.beginPath(); x.moveTo(sx, sy - z); x.lineTo(sx + z * 0.35, sy - z * 0.35); x.lineTo(sx + z, sy); x.lineTo(sx + z * 0.35, sy + z * 0.35);
              x.lineTo(sx, sy + z); x.lineTo(sx - z * 0.35, sy + z * 0.35); x.lineTo(sx - z, sy); x.lineTo(sx - z * 0.35, sy - z * 0.35); x.closePath(); x.fill();
            }
          }
          x.restore();
        }
      }
    }
    const rg = lv.ring;                          // the Giggle Wave (4.7): a rainbow ring from the ship; reduced: one soft flash
    if (rg) {
      const p = (now - rg.t0) / RING_MS;
      if (p >= 1) lv.ring = null;
      else if (p >= 0) {
        if (rm) { x.fillStyle = 'rgba(255,255,255,' + (0.22 * (1 - p)).toFixed(3) + ')'; x.fillRect(0, 0, L.W, L.ch); }
        else LD.waveRing(x, shipAt[0], shipAt[1], p * Math.hypot(L.W, L.ch), 1 - p * 0.8);
      }
    }
  }

  /* ---- the frame loop (4.13, 8.4) ---- */
  function loop(ts) {
    RAF = 0;
    if (!live()) return;
    try {
      RAF = requestAnimationFrame(loop);
      
      const now = typeof ts === 'number' ? ts : 0;
      const dt = lv.last ? Math.max(0, Math.min(1, (now - lv.last) / 1000)) : 0;
      lv.last = now;
      if (playing()) {
        lv.acc += dt;
        let n = 0;
        while (!lv.q && !G.done && lv.acc >= K.STEP && n < LV_MAXSTEPS) {
          const q = pending(G);
          if (q) { openQ(q); break; }
          step(G); afterStep();
          lv.acc -= K.STEP; n++;
        }
        if (lv.q || n >= LV_MAXSTEPS || G.done) lv.acc = 0;
        if (!lv.q && !G.done && G.open) openQ(G.open);   // opened outside the loop (a test stepping G): shown now
      } else lv.acc = 0;
      if (G.done) settle();                     // 4.9: the result is kept from the frame the level ends
      drain(now);
      drawHud();
      draw(now);
      if (G.done && !lv.over && !lv.paused && lv.L && lv.L.plays) {   // the card waits for the boss's float home and the party
        if (!lv.endAt) lv.endAt = now + (G.snacks <= 0 ? END_LOSE_MS : lv.bossFloat ? END_BOSS_MS : END_WIN_MS);
        else if (now >= lv.endAt) finish(now);
      }
      drawHand();
    } catch (e) {
      cancelAnimationFrame(RAF); RAF = 0;
      fail(e);
    }
  }

  layout();
  drawHud();
  AU.sayLine('go');                             // "\u05d9\u05b7\u05d0\u05dc\u05b0\u05dc\u05b8\u05d4!" (6.4), inside the tap that opened the level (F6)
  try { Promise.resolve(API.preload(planetWords(pid).map(w => w.he))).then(() => {}, () => {}); } catch (e) { /* the app's preload never throws */ }
  RAF = requestAnimationFrame(loop);

  return {
    key(k) {                                    // 8.5: Escape pauses a level; 1-3, r, Enter and Space during a question
      if (k === 'Escape') { if (lv.over) return false; pause(); return true; }
      const Q = lv.q;
      if (!Q || Q.done || !live() || !playing()) return false;   // nothing while paused, over or too small (2.8)
      if (k === '1' || k === '2' || k === '3') {
        const i = +k - 1;
        if (Q.kind === 'call') { if (!Q.btns[i]) return false; tapCall(Q, i); return true; }
        const bb = Q.bubbles[i];
        if (!bb) return false;
        tapBubble(Q, bb);
        return true;
      }
      if (k === 'r' || k === 'R') return replay(false);
      if (k === 'Enter' || k === ' ' || k === 'Spacebar') {
        const a = ROOT && ROOT.activeElement;
        if (a && a.tagName === 'BUTTON') return false;   // the browser presses the focused button
        return replay(false);
      }
      return false;
    },
    hide() { if (!lv.over) pause(); },          // 10.1: the page hidden (the sound already stopped by onHide)
    resize() { if (live()) layout(); },
    leave() {
      closeMenu();
      if (LV === lv) LV = null;
      if (CV === cv) { CV = null; CTX = null; }
    },
  };
};
/* === 32-draw.js === */
/* ---------- Kids drawing (notes/kids/SPEC-KIDS.md 2.11) ----------
   No image files: every picture is an emoji sprite or a code-drawn shape on a canvas.

   SPR, the sprite cache: each emoji is drawn once, with its 2 px #14123a outline, into an offscreen canvas of
   round(size x dpr) px (dpr = min(3, devicePixelRatio)), the emoji at 80% of the box (as tile_check.js measures it).
   Keys are emoji + '|' + that pixel size; the Map is kept in least-recently-used order (a hit moves the entry to the
   end). At most 96 entries and 4,194,304 backing pixels: past either, the oldest entry is evicted and its canvas set to
   0 x 0. go() and twkUnmount free the DOM pictures; twkUnmount also empties SPR (8.4).
     sprite(emoji, size)            the cached canvas (size in CSS px)
     drawPic(cv, emoji, box, shape, strip) a DOM picture: cv gets box x dpr pixels, the white tile ('tile', a rounded box, or
                                    'disc'), then one drawImage of the sprite; strip > 0 keeps that many px at the
                                    tile's bottom free for the word (2.12)
     drawCaptain(cv, size)          the captain: a round teal robot face with an antenna and two eyes (its mouth is
                                    the CSS piece over it, so it can move while a clip plays: 20-ui.js)
   The outline: the emoji's shape filled with #14123a, drawn at every whole-pixel offset (dx, dy) with dx*dx + dy*dy
   <= 4.5 (13 copies: the form tile_check.js measured at 3.65 : 1; DECISIONS X52), then the emoji on top. The offsets
   are CSS pixels (times dpr on the backing store), so the ring is 2 px on any screen. */

const SPR_MAX = 96;
const SPR_PIXELS = 4194304;
const OUTLINE = '#14123a';
const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Segoe UI Symbol",sans-serif';
const DPR = () => { const d = +window.devicePixelRatio || 1; return Math.max(1, Math.min(3, d)); };
const sprPixels = () => { let n = 0; SPR.forEach(c => { n += c.width * c.height; }); return n; };
const SPR = new Map();
const INK_TOP = 0.135, INK_H = 0.75;                // where an emoji's ink starts in its sprite, and its height (of the size)

function freeCanvas(c) { if (c) { c.width = 0; c.height = 0; } }

function sprite(emoji, size) {
  const px = Math.max(1, Math.round(size * DPR()));
  const key = emoji + '|' + px;
  const hit = SPR.get(key);
  if (hit) { SPR.delete(key); SPR.set(key, hit); return hit; }
  const c = el('canvas');
  c.width = px; c.height = px;
  const shape = el('canvas');
  shape.width = px; shape.height = px;
  try {
    const x = shape.getContext('2d');
    x.font = Math.round(0.8 * px * 0.8) + 'px ' + EMOJI_FONT;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(emoji, px / 2, px / 2 + 0.04 * px);
    const out = c.getContext('2d');
    const glyph = el('canvas');                     // the emoji itself, before the shape is filled
    glyph.width = px; glyph.height = px;
    glyph.getContext('2d').drawImage(shape, 0, 0);
    x.globalCompositeOperation = 'source-in';
    x.fillStyle = OUTLINE; x.fillRect(0, 0, px, px);
    const k = px / size;                            // backing pixels per CSS pixel
    for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) if (dx * dx + dy * dy <= 4.5) out.drawImage(shape, dx * k, dy * k);
    out.drawImage(glyph, 0, 0);
    freeCanvas(glyph);
  } catch (e) { /* no 2d context (a canvas limit was hit): an empty sprite, nothing worse */ }
  freeCanvas(shape);
  SPR.set(key, c);
  while (SPR.size > SPR_MAX || (SPR.size > 1 && sprPixels() > SPR_PIXELS)) {
    const [k0, c0] = SPR.entries().next().value;
    if (c0 === c) break;
    SPR.delete(k0); freeCanvas(c0);
  }
  return c;
}

function roundRect(x, w, h, r) {
  x.beginPath();
  x.moveTo(r, 0); x.lineTo(w - r, 0); x.arcTo(w, 0, w, r, r);
  x.lineTo(w, h - r); x.arcTo(w, h, w - r, h, r);
  x.lineTo(r, h); x.arcTo(0, h, 0, h - r, r);
  x.lineTo(0, r); x.arcTo(0, 0, r, 0, r);
  x.closePath();
}

function drawPic(cv, emoji, box, shape, strip) {
  const px = Math.max(1, Math.round(box * DPR()));
  cv.width = px; cv.height = px;
  cv.style.width = box + 'px'; cv.style.height = box + 'px';
  const x = cv.getContext('2d');
  if (!x) return cv;
  x.clearRect(0, 0, px, px);
  x.fillStyle = '#ffffff';
  if (shape === 'disc') { x.beginPath(); x.arc(px / 2, px / 2, px / 2, 0, 2 * Math.PI); x.fill(); }
  else { roundRect(x, px, px, Math.round(px * 0.16)); x.fill(); }
  if (emoji && strip) {                             // the emoji's ink is 14-88 % of its sprite's height (all 180 pictures), 2 px outline
    const s = Math.min(box, Math.floor((box - strip - 5) / INK_H)), k = px / box;
    x.drawImage(sprite(emoji, s), (box - s) / 2 * k, (3 - INK_TOP * s) * k, s * k, s * k);
  } else if (emoji) x.drawImage(sprite(emoji, box), 0, 0, px, px);
  return cv;
}

function drawCaptain(cv, size) {
  const px = Math.max(1, Math.round(size * DPR()));
  cv.width = px; cv.height = px;
  cv.style.width = size + 'px'; cv.style.height = size + 'px';
  const x = cv.getContext('2d');
  if (!x) return cv;
  const u = px / 56;                                // drawn on a 56-unit square
  x.clearRect(0, 0, px, px);
  x.lineCap = 'round';
  x.strokeStyle = '#cfd3ff'; x.lineWidth = 2.5 * u;  // the antenna
  x.beginPath(); x.moveTo(28 * u, 10 * u); x.lineTo(28 * u, 4 * u); x.stroke();
  x.fillStyle = '#ffd166';
  x.beginPath(); x.arc(28 * u, 4 * u, 3 * u, 0, 2 * Math.PI); x.fill();
  x.fillStyle = '#2ec4b6';                          // the round teal face
  x.beginPath(); x.arc(28 * u, 32 * u, 22 * u, 0, 2 * Math.PI); x.fill();
  x.fillStyle = '#ffffff';                          // two round eyes
  for (const ex of [20, 36]) { x.beginPath(); x.arc(ex * u, 28 * u, 5.5 * u, 0, 2 * Math.PI); x.fill(); }
  x.fillStyle = '#14123a';
  for (const ex of [21, 37]) { x.beginPath(); x.arc(ex * u, 29 * u, 2.6 * u, 0, 2 * Math.PI); x.fill(); }
  x.fillStyle = '#ff6fb5';                          // cheeks
  for (const ex of [13, 43]) { x.beginPath(); x.arc(ex * u, 37 * u, 2.6 * u, 0, 2 * Math.PI); x.fill(); }
  return cv;
}

/* ---------- B-K6: the level's drawing (2.8, 2.11, 4.2-4.4, 7.2) ----------
   Code-drawn, no image files. Every LD function draws on the level canvas's 2d context x, whose transform is the
   device pixel ratio, so all sizes are CSS px. g is the level geometry of 31-level.js (lvLayout): {cell, mx, my, W, ch}
   with the grid's top-left corner at (mx, my); a point [c, r] in cells is at LD.at(g, [c, r]). t is the frame time in
   ms (performance time), rm true under reduced motion (2.11: the game itself moves the same; only the idle bobbing
   and pulsing stop).
     LD.at(g, p)                         [x, y] in px of a point in cells
     LD.floor(x, g)                      the space background and the station floor under the grid
     LD.path(x, g, M)                    the path the aliens walk (M from 30-sim.js prep: pts, the cell centres)
     LD.pad(x, g, pad, glow, t, rm)      one pad (a cell); glow: the energy covers the cheapest open robot (2.8)
     LD.robot(x, kind, cx, cy, s, lv, t, rm)   Bubble Bot (teal box, eyes, antenna, bubble wand), Tickle Bot (orange
                                         box, feather arm), Lullaby Bot (purple box, moon on its head); s the box size;
                                         lv 2: bigger, with a star
     LD.robotIcon(cv, kind, size)        the same robot on a small DOM canvas (the robot menu's buttons)
     LD.alien(x, kind, cx, cy, s, t, o)  a round jelly blob with googly eyes and a little bounce: wobbler green,
                                         zoomer pink and small, chonk purple and big, boss (Big Muncho) twice the size
                                         with rainbow stripes and a party hat; o: {fill 0-1 (the ring of tiny bubbles
                                         around it, 2.11), sleepy (the small white sleep cloud over its head), dance
                                         (a happy wiggle: the alien dance, the snack party, the boss at home), snack (an
                                         emoji it carries home), full (the size its sprite is taken at, so a shrinking
                                         alien reuses one cached sprite), id (its bounce phase)}
     LD.alienSize(kind, cell)            its drawn size: 0.8 cell (zoomer 0.68, chonk 0.96), boss 1.6 cell (7.2)
     LD.puff(x, kind, from, to, p, cell) what a robot sends, p 0-1 of its 0.2 s: a bubble flying to the alien, a soft
                                         ring of feathers or of music notes spreading over the robot's range
     LD.homeBubble(x, kind, from, to, p, s, t)   a full alien inside a giggling bubble floating up to the ship (1.2 s)
     LD.ship(x, g, M, t, rm)             the alien ship over the top cell of the path's first column (4.2: centre
                                         [col + 0.5, 0.5], 1.6 x 1 cells)
     LD.pantry(x, g, M, list, left)      the pantry on the path's last cell: the 10 snack pictures of the pantry list on
                                         small white tiles with the outline, the first `left` of them still there
     LD.cloud(x, cx, cy, r, t)           the Giggle Cloud: a pink cloud raining tiny hearts, with its word
     LD.puddle(x, cx, cy, r, t)          the Jelly Puddle: a wobbly green puddle; LD.puddleWord(x, cx, cy, r) its word, drawn after the
                                         aliens so that none walks over it
     LD.waveRing(x, cx, cy, r, a)        the Giggle Wave: a rainbow ring of radius r, alpha a
     LD.balloon(x, cx, cy, s, t, pop)    the Giggle Balloon: a big soap-bubble balloon; pop 0-1 bursts it into giggles
     LD.bubble(x, emoji, cx, cy, d, o)   a map-order bubble: the picture on a white disc of d px (2.11), o: {dim, glow, pw}:
                                         pw {text, fs, dx, y, w, h, up} is its word's pill (2.12; 31-level.js bubbleWords): on the
                                         disc's bottom edge (up: its top edge), the picture moved the other way to make room
     LD.bubSize(d)                       the size of the picture's sprite in a disc of d px
     LD.word(x, text, cx, cy, room, hi)  a word on the canvas, white with the outline, centred at (cx, cy), as large as fits
                                         room px (hi px at most); nothing under PIC_MIN px. Returns its size, or 0
     LD.map(x, g, M, pads, list, left)   the still map (floor, path, pads, ship, pantry): what the level draws under a
                                         host too short to play (2.8), then LD.dim
     LD.dim(x, w, h)                     a dark veil over the whole canvas
     LD.upright(x, w, h, t, rm)          a phone outline turning from sideways to upright, with a curved arrow and
                                         the word "Turn" (2.8, only on a host wider than tall); still and upright under reduced
                                         motion */
const KC = { space: '#14123a', panel: '#24205e', floor: '#1d1a4c', path: '#2f2a78', pad: '#3a3585', soft: '#cfd3ff',
  teal: '#2ec4b6', pink: '#ff6fb5', yellow: '#ffd166', green: '#7bd389', purple: '#9b5de5', orange: '#ff9f43', white: '#ffffff' };
const ALIEN_LOOK = { wobbler: ['#7bd389', 0.8], zoomer: ['#ff6fb5', 0.68], chonk: ['#9b5de5', 0.96], boss: ['#ff9f43', 1.6] };
const ROBOT_LOOK = { bubble: '#2ec4b6', tickle: '#ff9f43', lullaby: '#9b5de5' };
const RAINBOW = ['#ff6fb5', '#ff9f43', '#ffd166', '#7bd389', '#2ec4b6', '#9b5de5'];

const LD = {
  at(g, p) { return [g.mx + p[0] * g.cell, g.my + p[1] * g.cell]; },
  floor(x, g) {
    x.fillStyle = KC.space; x.fillRect(0, 0, g.W, g.ch);
    x.fillStyle = KC.floor;
    roundRectAt(x, g.mx, g.my, 8 * g.cell, 13 * g.cell, Math.round(g.cell * 0.4)); x.fill();
    x.fillStyle = 'rgba(207,211,255,0.10)';                     /* a few rivets on the station floor */
    for (let c = 1; c < 8; c++) for (let r = 1; r < 13; r++) { x.beginPath(); x.arc(g.mx + c * g.cell, g.my + r * g.cell, Math.max(1, g.cell * 0.04), 0, 2 * Math.PI); x.fill(); }
  },
  path(x, g, M) {
    const pts = M.pts.map(p => LD.at(g, p));
    x.save();
    x.lineJoin = 'round'; x.lineCap = 'round';
    x.strokeStyle = KC.path; x.lineWidth = 0.8 * g.cell;
    x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.stroke();
    x.strokeStyle = 'rgba(207,211,255,0.22)'; x.lineWidth = Math.max(1.5, g.cell * 0.06);
    x.setLineDash([g.cell * 0.18, g.cell * 0.22]);
    x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.stroke();
    x.restore();
  },
  pad(x, g, pad, glow, t, rm) {
    const [px, py] = LD.at(g, pad), c = g.cell, k = c * 0.1;
    x.save();
    roundRectAt(x, px + k, py + k, c - 2 * k, c - 2 * k, c * 0.2);
    x.fillStyle = KC.pad; x.fill();
    if (glow) {
      const a = rm ? 0.95 : 0.6 + 0.4 * Math.sin(t / 260);
      x.strokeStyle = 'rgba(255,209,102,' + a.toFixed(3) + ')'; x.lineWidth = Math.max(2, c * 0.08); x.stroke();
    } else { x.strokeStyle = 'rgba(207,211,255,0.25)'; x.lineWidth = Math.max(1, c * 0.04); x.stroke(); }
    x.restore();
  },
  robot(x, kind, cx, cy, s, lv, t, rm) {
    const z = lv === 2 ? s * 1.15 : s, h = z * 0.62, w = z * 0.7, top = cy - h * 0.35;
    const col = ROBOT_LOOK[kind] || KC.teal, bob = rm ? 0 : Math.sin(t / 420 + cx) * z * 0.02;
    x.save();
    x.translate(0, bob);
    x.lineCap = 'round'; x.lineJoin = 'round';
    if (kind === 'lullaby') {                                /* a moon on its head */
      x.fillStyle = KC.yellow;
      x.beginPath(); x.arc(cx, top - z * 0.12, z * 0.13, 0, 2 * Math.PI); x.fill();
      x.fillStyle = col;
      x.beginPath(); x.arc(cx + z * 0.06, top - z * 0.15, z * 0.11, 0, 2 * Math.PI); x.fill();
    } else {                                                 /* an antenna */
      x.strokeStyle = KC.soft; x.lineWidth = Math.max(1.5, z * 0.05);
      x.beginPath(); x.moveTo(cx, top); x.lineTo(cx, top - z * 0.16); x.stroke();
      x.fillStyle = KC.yellow; x.beginPath(); x.arc(cx, top - z * 0.19, z * 0.05, 0, 2 * Math.PI); x.fill();
    }
    if (kind === 'bubble') {                                 /* a bubble wand */
      x.strokeStyle = KC.soft; x.lineWidth = Math.max(1.5, z * 0.05);
      x.beginPath(); x.moveTo(cx + w * 0.45, cy); x.lineTo(cx + w * 0.72, top + h * 0.05); x.stroke();
      x.strokeStyle = KC.white; x.lineWidth = Math.max(1.2, z * 0.04);
      x.beginPath(); x.arc(cx + w * 0.76, top - h * 0.06, z * 0.1, 0, 2 * Math.PI); x.stroke();
    } else if (kind === 'tickle') {                          /* a feather arm */
      x.strokeStyle = KC.soft; x.lineWidth = Math.max(1.5, z * 0.05);
      x.beginPath(); x.moveTo(cx + w * 0.45, cy); x.lineTo(cx + w * 0.62, cy - h * 0.25); x.stroke();
      x.fillStyle = KC.pink;
      x.beginPath(); x.ellipse(cx + w * 0.7, cy - h * 0.55, z * 0.07, z * 0.2, 0.5, 0, 2 * Math.PI); x.fill();
    }
    roundRectAt(x, cx - w / 2, top, w, h, z * 0.14);         /* the box */
    x.fillStyle = col; x.fill();
    x.fillStyle = 'rgba(20,18,58,0.18)'; x.fillRect(cx - w / 2 + z * 0.05, top + h * 0.78, w - z * 0.1, h * 0.12);
    x.fillStyle = KC.white;                                  /* two round eyes */
    for (const ex of [-0.17, 0.17]) { x.beginPath(); x.arc(cx + ex * w, top + h * 0.42, z * 0.1, 0, 2 * Math.PI); x.fill(); }
    x.fillStyle = KC.space;
    for (const ex of [-0.15, 0.19]) { x.beginPath(); x.arc(cx + ex * w, top + h * 0.44, z * 0.045, 0, 2 * Math.PI); x.fill(); }
    if (lv === 2) starAt(x, cx - w * 0.5, top - z * 0.02, z * 0.16, KC.yellow);
    x.restore();
  },
  robotIcon(cv, kind, size) {
    const px = Math.max(1, Math.round(size * DPR()));
    cv.width = px; cv.height = px;
    cv.style.width = size + 'px'; cv.style.height = size + 'px';
    const x = cv.getContext('2d');
    if (!x) return cv;
    x.setTransform(px / size, 0, 0, px / size, 0, 0);
    x.clearRect(0, 0, size, size);
    LD.robot(x, kind, size * 0.46, size * 0.58, size * 0.92, 1, 0, true);
    return cv;
  },
  alienSize(kind, cell) { return (ALIEN_LOOK[kind] || ALIEN_LOOK.wobbler)[1] * cell; },
  alien(x, kind, cx, cy, s, t, o) {
    o = o || {};
    const look = ALIEN_LOOK[kind] || ALIEN_LOOK.wobbler, ph = (o.id || 0) * 1.7;
    const hop = o.dance ? Math.abs(Math.sin(t / 140 + ph)) * s * 0.18 : Math.abs(Math.sin(t / 210 + ph)) * s * 0.05;
    const tilt = o.dance ? Math.sin(t / 160 + ph) * 0.25 : 0;
    const r = s / 2, y = cy - hop;
    x.save();
    x.translate(cx, y); x.rotate(tilt);
    if (o.fill !== undefined) {                              /* the ring of tiny bubbles: it fills with giggles */
      const n = kind === 'boss' ? 16 : 10, on = Math.round(Math.max(0, Math.min(1, o.fill)) * n), br = Math.max(1.5, s * 0.05);
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + i * 2 * Math.PI / n;
        x.beginPath(); x.arc(Math.cos(a) * (r + br * 1.8), Math.sin(a) * (r + br * 1.8), br, 0, 2 * Math.PI);
        x.fillStyle = i < on ? 'rgba(255,255,255,0.95)' : 'rgba(207,211,255,0.18)'; x.fill();
      }
    }
    x.beginPath(); x.ellipse(0, r * 0.06, r, r * 0.94, 0, 0, 2 * Math.PI);
    x.fillStyle = look[0]; x.fill();
    if (kind === 'boss') {                                   /* rainbow stripes */
      x.save(); x.clip();
      RAINBOW.forEach((c, i) => { x.fillStyle = c; x.globalAlpha = 0.55; x.fillRect(-r, -r + i * (2 * r / 6), 2 * r, r / 6); });
      x.restore();
      x.fillStyle = KC.yellow;                               /* a party hat */
      x.beginPath(); x.moveTo(-r * 0.32, -r * 0.82); x.lineTo(r * 0.32, -r * 0.82); x.lineTo(r * 0.05, -r * 1.5); x.closePath(); x.fill();
      x.fillStyle = KC.pink; x.beginPath(); x.arc(r * 0.05, -r * 1.52, r * 0.1, 0, 2 * Math.PI); x.fill();
    }
    x.fillStyle = 'rgba(255,255,255,0.28)';                  /* jelly shine */
    x.beginPath(); x.ellipse(-r * 0.4, -r * 0.42, r * 0.22, r * 0.13, -0.6, 0, 2 * Math.PI); x.fill();
    for (const [ex, er] of [[-0.32, 0.27], [0.3, 0.22]]) {   /* googly eyes, one bigger */
      x.fillStyle = KC.white; x.beginPath(); x.arc(ex * r, -r * 0.1, er * r, 0, 2 * Math.PI); x.fill();
      const wob = Math.sin(t / 180 + ph + ex * 5) * er * r * 0.35;
      x.fillStyle = KC.space; x.beginPath(); x.arc(ex * r + wob, -r * 0.06, er * r * 0.48, 0, 2 * Math.PI); x.fill();
    }
    x.strokeStyle = KC.space; x.lineWidth = Math.max(1.2, s * 0.05); x.lineCap = 'round';   /* a goofy smile */
    x.beginPath(); x.arc(0, r * 0.22, r * 0.3, 0.15 * Math.PI, 0.85 * Math.PI); x.stroke();
    x.restore();
    if (o.sleepy) {                                          /* the small white sleep cloud over its head */
      x.fillStyle = 'rgba(255,255,255,0.9)';
      for (const [dx, dy, rr] of [[-0.18, -1.22, 0.16], [0.02, -1.3, 0.2], [0.22, -1.2, 0.15]]) { x.beginPath(); x.arc(cx + dx * s, y + dy * r, rr * s, 0, 2 * Math.PI); x.fill(); }
    }
    if (o.snack) {                                           /* the sprite at one size (o.full: the alien's full size), scaled in the box */
      const z = Math.max(8, s * 0.55), zs = Math.max(8, Math.round((o.full || s) * 0.55));
      x.drawImage(sprite(o.snack, zs), cx + r * 0.4, y - z * 0.2, z, z);
    }
  },
  puff(x, kind, from, to, p, cell) {
    p = Math.max(0, Math.min(1, p));
    x.save();
    if (kind === 'bubble') {
      const bx = from[0] + (to[0] - from[0]) * p, by = from[1] + (to[1] - from[1]) * p;
      x.strokeStyle = 'rgba(255,255,255,0.9)'; x.fillStyle = 'rgba(46,196,182,0.25)'; x.lineWidth = Math.max(1, cell * 0.04);
      x.beginPath(); x.arc(bx, by, cell * 0.14, 0, 2 * Math.PI); x.fill(); x.stroke();
    } else {
      const R = (K.ROBOTS[kind] ? K.ROBOTS[kind].r : 2) * cell * (0.35 + 0.65 * p), n = 8;
      x.globalAlpha = 1 - p * 0.7;
      for (let i = 0; i < n; i++) {
        const a = i * 2 * Math.PI / n + p;
        const px = from[0] + Math.cos(a) * R, py = from[1] + Math.sin(a) * R;
        if (kind === 'tickle') { x.fillStyle = KC.pink; x.beginPath(); x.ellipse(px, py, cell * 0.05, cell * 0.13, a, 0, 2 * Math.PI); x.fill(); }
        else { noteAt(x, px, py, cell * 0.16, KC.soft); }
      }
    }
    x.restore();
  },
  homeBubble(x, kind, from, to, p, s, t) {
    p = Math.max(0, Math.min(1, p));
    const e = p * p * (3 - 2 * p), cx = from[0] + (to[0] - from[0]) * e, cy = from[1] + (to[1] - from[1]) * e - Math.sin(p * Math.PI) * s * 0.6;
    const k = 1 - 0.45 * p;
    x.save();
    x.globalAlpha = p > 0.85 ? (1 - p) / 0.15 : 1;
    LD.alien(x, kind, cx, cy, s * k, t, { dance: true });
    x.strokeStyle = 'rgba(255,255,255,0.85)'; x.lineWidth = Math.max(1, s * 0.05);
    x.fillStyle = 'rgba(255,111,181,0.12)';
    x.beginPath(); x.arc(cx, cy, s * k * 0.72, 0, 2 * Math.PI); x.fill(); x.stroke();
    x.restore();
  },
  ship(x, g, M, t, rm) {
    const c0 = M.pts[0][0], [cx, cy] = LD.at(g, [c0, 0.5]), w = 1.6 * g.cell, h = g.cell, bob = rm ? 0 : Math.sin(t / 500) * g.cell * 0.04;
    x.save();
    x.translate(0, bob);
    x.fillStyle = 'rgba(123,211,137,0.85)';                  /* the dome */
    x.beginPath(); x.ellipse(cx, cy - h * 0.12, w * 0.24, h * 0.3, 0, Math.PI, 2 * Math.PI); x.fill();
    x.fillStyle = '#8f8bd6';                                 /* the saucer */
    x.beginPath(); x.ellipse(cx, cy + h * 0.06, w / 2, h * 0.24, 0, 0, 2 * Math.PI); x.fill();
    x.fillStyle = '#6b67b8';
    x.beginPath(); x.ellipse(cx, cy + h * 0.14, w * 0.42, h * 0.1, 0, 0, 2 * Math.PI); x.fill();
    for (let i = 0; i < 5; i++) {                            /* little lights */
      const on = rm || Math.floor(t / 300 + i) % 2 === 0;
      x.fillStyle = on ? KC.yellow : KC.pink;
      x.beginPath(); x.arc(cx - w * 0.34 + i * w * 0.17, cy + h * 0.06, Math.max(1.5, g.cell * 0.05), 0, 2 * Math.PI); x.fill();
    }
    x.restore();
  },
  pantry(x, g, M, list, left) {
    const last = M.pts[M.pts.length - 1], [cx, cy] = LD.at(g, last), c = g.cell;
    const w = Math.min(2.4 * c, 8 * c), h = 1.1 * c;
    const x0 = Math.max(g.mx + 2, Math.min(g.mx + 8 * c - w - 2, cx - w / 2)), y0 = Math.min(g.my + 13 * c - h - 2, cy - h / 2);
    x.save();
    roundRectAt(x, x0, y0, w, h, c * 0.18);
    x.fillStyle = '#5a3d8f'; x.fill();
    x.strokeStyle = KC.yellow; x.lineWidth = Math.max(1.5, c * 0.05); x.stroke();
    const n = list.length, cols = Math.ceil(n / 2), tile = Math.min((w - 6) / cols - 2, (h - 6) / 2 - 2);
    for (let i = 0; i < n; i++) {
      const tx = x0 + 3 + (i % cols) * ((w - 6) / cols) + ((w - 6) / cols - tile) / 2, ty = y0 + 3 + Math.floor(i / cols) * ((h - 6) / 2) + ((h - 6) / 2 - tile) / 2;
      if (i < left) {
        x.fillStyle = KC.white; roundRectAt(x, tx, ty, tile, tile, tile * 0.22); x.fill();
        x.drawImage(sprite(list[i], tile), tx, ty, tile, tile);
      } else {
        x.strokeStyle = 'rgba(207,211,255,0.35)'; x.lineWidth = 1; roundRectAt(x, tx, ty, tile, tile, tile * 0.22); x.stroke();
      }
    }
    x.restore();
  },
  cloud(x, cx, cy, r, t) {
    x.save();
    x.fillStyle = 'rgba(255,111,181,0.16)'; x.beginPath(); x.arc(cx, cy, r, 0, 2 * Math.PI); x.fill();
    x.fillStyle = 'rgba(255,111,181,0.9)';
    for (const [dx, dy, rr] of [[-0.3, -0.05, 0.26], [0, -0.18, 0.32], [0.3, -0.04, 0.25], [0, 0.06, 0.28]]) { x.beginPath(); x.arc(cx + dx * r, cy - r * 0.35 + dy * r, rr * r, 0, 2 * Math.PI); x.fill(); }
    for (let i = 0; i < 6; i++) {                            /* tiny hearts falling */
      const p = ((t / 900) + i / 6) % 1;
      heartAt(x, cx + (i - 2.5) * r * 0.22, cy - r * 0.15 + p * r * 0.9, r * 0.09, 'rgba(255,255,255,' + (1 - p).toFixed(3) + ')');
    }
    LD.word(x, picWord('fx', 'cloud'), cx, cy - r * 0.42, r * 1.05, 16);
    x.restore();
  },
  puddle(x, cx, cy, r, t) {
    x.save();
    x.fillStyle = 'rgba(123,211,137,0.55)';
    x.beginPath();
    for (let i = 0; i <= 24; i++) {
      const a = i * 2 * Math.PI / 24, w = 1 + 0.06 * Math.sin(a * 5 + t / 260);
      const px = cx + Math.cos(a) * r * w, py = cy + Math.sin(a) * r * 0.62 * w;
      if (i) x.lineTo(px, py); else x.moveTo(px, py);
    }
    x.closePath(); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.35)'; x.beginPath(); x.ellipse(cx - r * 0.3, cy - r * 0.15, r * 0.2, r * 0.08, 0, 0, 2 * Math.PI); x.fill();
    x.restore();
  },
  puddleWord(x, cx, cy, r) { LD.word(x, picWord('fx', 'puddle'), cx, cy + r * 0.2, r * 1.2, 16); },
  waveRing(x, cx, cy, r, a) {
    x.save();
    x.globalAlpha = Math.max(0, Math.min(1, a));
    RAINBOW.forEach((c, i) => { x.strokeStyle = c; x.lineWidth = 5; x.beginPath(); x.arc(cx, cy, Math.max(1, r - i * 5), 0, 2 * Math.PI); x.stroke(); });
    x.restore();
  },
  balloon(x, cx, cy, s, t, pop) {
    x.save();
    if (pop > 0) {                                           /* it pops into giggles: little rings spreading */
      x.globalAlpha = Math.max(0, 1 - pop);
      for (let i = 0; i < 10; i++) { const a = i * 2 * Math.PI / 10; x.strokeStyle = RAINBOW[i % 6]; x.lineWidth = 2; x.beginPath(); x.arc(cx + Math.cos(a) * s * pop, cy + Math.sin(a) * s * pop, s * 0.08, 0, 2 * Math.PI); x.stroke(); }
      x.restore(); return;
    }
    const g = x.createRadialGradient(cx - s * 0.15, cy - s * 0.2, s * 0.05, cx, cy, s / 2);
    g.addColorStop(0, 'rgba(255,255,255,0.8)'); g.addColorStop(0.5, 'rgba(155,93,229,0.18)'); g.addColorStop(1, 'rgba(46,196,182,0.45)');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, s / 2, 0, 2 * Math.PI); x.fill();
    x.strokeStyle = 'rgba(255,255,255,0.8)'; x.lineWidth = 2; x.stroke();
    x.strokeStyle = KC.soft; x.lineWidth = 1.5;               /* its string */
    x.beginPath(); x.moveTo(cx, cy + s / 2); x.quadraticCurveTo(cx + Math.sin(t / 300) * s * 0.1, cy + s * 0.7, cx, cy + s * 0.9); x.stroke();
    x.restore();
  },
  bubble(x, emoji, cx, cy, d, o) {
    o = o || {};
    x.save();
    if (o.dim) x.globalAlpha = 0.4;
    if (o.glow) { x.fillStyle = 'rgba(255,209,102,0.85)'; x.beginPath(); x.arc(cx, cy, d / 2 + 5, 0, 2 * Math.PI); x.fill(); }
    x.fillStyle = KC.white; x.beginPath(); x.arc(cx, cy, d / 2, 0, 2 * Math.PI); x.fill();
    const p = o.pw, s = p ? LD.bubSize(d) : d, up = p ? (p.up ? 1 : -1) * 0.06 * d : 0;
    if (emoji) x.drawImage(sprite(emoji, s), cx - s / 2, cy - s / 2 + up, s, s);
    if (p) {
      x.fillStyle = KC.space; roundRectAt(x, cx + p.dx - p.w / 2, cy + p.y - p.h / 2, p.w, p.h, p.h / 2); x.fill();
      x.fillStyle = KC.white; x.font = PIC_FONT(p.fs); x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(p.text, cx + p.dx, cy + p.y + 1);
    }
    x.restore();
  },
  bubSize(d) { return Math.round(d * 0.86); },
  word(x, text, cx, cy, room, hi) {
    if (!text) return 0;
    x.save();
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
    let fs = hi;
    for (; fs >= PIC_MIN; fs--) { x.font = PIC_FONT(fs); if (x.measureText(text).width <= room) break; }
    if (fs >= PIC_MIN) {
      x.strokeStyle = OUTLINE; x.lineWidth = 4; x.strokeText(text, cx, cy);
      x.fillStyle = KC.white; x.fillText(text, cx, cy);
    }
    x.restore();
    return fs >= PIC_MIN ? fs : 0;
  },
  map(x, g, M, pads, list, left) {
    LD.floor(x, g); LD.path(x, g, M);
    for (const p of pads) LD.pad(x, g, p, false, 0, true);
    LD.pantry(x, g, M, list, left);
    LD.ship(x, g, M, 0, true);
  },
  dim(x, w, h) { x.fillStyle = 'rgba(20,18,58,0.62)'; x.fillRect(0, 0, w, h); },
  upright(x, w, h, t, rm) {
    x.fillStyle = KC.space; x.fillRect(0, 0, w, h);
    const s = Math.min(w, h) * 0.42, cx = w / 2, cy = h / 2;
    const cyc = rm ? 1 : (t % 2600) / 2600, p = cyc < 0.25 ? 0 : cyc < 0.75 ? (cyc - 0.25) / 0.5 : 1;
    const ang = (1 - (p * p * (3 - 2 * p))) * Math.PI / 2;
    x.save();
    x.strokeStyle = KC.yellow; x.lineWidth = Math.max(3, s * 0.05); x.lineCap = 'round';   /* the curved arrow */
    x.beginPath(); x.arc(cx, cy, s * 0.78, -Math.PI * 0.95, -Math.PI * 0.55); x.stroke();
    const ax = cx + Math.cos(-Math.PI * 0.55) * s * 0.78, ay = cy + Math.sin(-Math.PI * 0.55) * s * 0.78;
    x.fillStyle = KC.yellow; x.beginPath(); x.moveTo(ax + s * 0.12, ay - s * 0.02); x.lineTo(ax - s * 0.04, ay - s * 0.12); x.lineTo(ax - s * 0.03, ay + s * 0.1); x.closePath(); x.fill();
    x.translate(cx, cy); x.rotate(ang);
    roundRectAt(x, -s * 0.28, -s * 0.5, s * 0.56, s, s * 0.08);             /* the phone */
    x.fillStyle = KC.panel; x.fill();
    x.strokeStyle = KC.white; x.lineWidth = Math.max(3, s * 0.045); x.stroke();
    x.fillStyle = KC.soft; x.beginPath(); x.arc(0, s * 0.4, s * 0.04, 0, 2 * Math.PI); x.fill();
    x.restore();
    LD.word(x, picWord('ui', 'turn'), cx, Math.min(h - 16, cy + s * 0.5 + 24), w * 0.6, 26);
  },
};
function roundRectAt(x, x0, y0, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  x.beginPath();
  x.moveTo(x0 + r, y0); x.lineTo(x0 + w - r, y0); x.arcTo(x0 + w, y0, x0 + w, y0 + r, r);
  x.lineTo(x0 + w, y0 + h - r); x.arcTo(x0 + w, y0 + h, x0 + w - r, y0 + h, r);
  x.lineTo(x0 + r, y0 + h); x.arcTo(x0, y0 + h, x0, y0 + h - r, r);
  x.lineTo(x0, y0 + r); x.arcTo(x0, y0, x0 + r, y0, r);
  x.closePath();
}
function starAt(x, cx, cy, r, col) {
  x.fillStyle = col; x.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
  x.closePath(); x.fill();
}
function heartAt(x, cx, cy, r, col) {
  x.fillStyle = col; x.beginPath();
  x.moveTo(cx, cy + r);
  x.bezierCurveTo(cx - r * 1.6, cy - r * 0.2, cx - r * 0.6, cy - r * 1.4, cx, cy - r * 0.45);
  x.bezierCurveTo(cx + r * 0.6, cy - r * 1.4, cx + r * 1.6, cy - r * 0.2, cx, cy + r);
  x.fill();
}
function noteAt(x, cx, cy, s, col) {
  x.fillStyle = col; x.strokeStyle = col; x.lineWidth = Math.max(1, s * 0.12);
  x.beginPath(); x.ellipse(cx, cy, s * 0.3, s * 0.22, -0.4, 0, 2 * Math.PI); x.fill();
  x.beginPath(); x.moveTo(cx + s * 0.27, cy); x.lineTo(cx + s * 0.27, cy - s * 0.8); x.lineTo(cx + s * 0.55, cy - s * 0.6); x.stroke();
}


/* === 40-games.js === */
/* ---------- Kids mini-games: what they share (notes/games/SPEC-GAMES.md 9; DECISIONS XK6) ----------
   A mini-game is a short round (GAME_CALLS questions, 1 to 2 minutes) in which the child hears a Hebrew word and picks its
   picture. This file holds the words, the questions, the voice, the help, the pause, the end and the way in; a game's
   own file (41-jelly.js) holds only its toy: what moves and what is drawn.

   A game registers itself at load:  GAMES.push({id, name, screen, count, stickers: [4], icon(x, s)})
     id        its key in the record's g: [rounds played to the end, best stars] (10-state.js ST.game, ST.gameDone)
     screen    SCREENS[screen] = box => gameScreen(box, game, make)
     count     what its toy counts: a key of PIC_NAMES.hud (the word under the number in the bar)
     stickers  4 emoji of its own, earned at its rounds GSTK_AT (their words: 03-words.js)
   A game may bring its own words and home (44-dress.js):  free (true: open from the start, no planet needed; it has its own
     button on the Star Map and no card on the Games screen), home and homeName (where Back and the cards lead), end (the
     captain's line at the end), endWord ({he, tr, en}: that line in the bubble), deck(n), options(id), word(id), tile(id, size), retile(button, id, size)
   The Games screen, the sticker book and the record show only what is registered: a game that does not exist yet has no button.

   The words (gamePool): met words only (so only planets the child has been on), each with at least one other met word of its
   planet it may stand beside. The games open (gamesOpen) with the first planet's win and GAME_MIN such words.
   The pictures (gameOptions): the word and 2 others of its own planet (1 while it has 0 stars, or when no third fits), all
   met; never two that QP.allowed refuses (24-play.js, SPEC-KIDS 3.3) or that GAME_ALIKE lists.
   What an answer writes (rule F3): nothing. No word's stars or day change, no word is met here, and none counts as asked
   today (QP.asked is never called), so Play and the levels ask exactly what they would have asked without the games. Only a
   round played to its end writes, and only g (ST.gameDone).

   gameScreen(box, game, make) builds the bar (Back, a dot for each question, the count), the call row (the captain, the speaker,
   his speech bubble), the stage with its canvas, the frame loop, the pause card and the end card. make(kit) returns
     {layout(W, H), step(dt), draw(x, W, H, t), key(k), autoPick()}      t: game seconds; step runs only while not paused
   and uses
     kit.ask()        the next question: kit.q = {id, w, opts, open, done, first, hint, missed}. "Where is" and the word are said;
                      open once "where" was heard (3 s at most)
     kit.pick(i)      the child's choice, called inside its click (the voice starts there, F6): 'right', 'wrong' or ''.
                      Wrong: "Almost!" and the word again, the right picture glows; nothing is lost
     kit.settled()    after a right pick: the captain has finished (GAME_WAIT s at most)
     kit.say(id)      a captain's line;  kit.talking() true while he speaks
     kit.count(n)     adds to the count in the bar (it only grows)
     kit.save()       the round is over and counts from now on (stars, record); called before a toy's last show, so that who leaves
                      during the show keeps what was won. Only the first call counts
     kit.finish()     the end: kit.save(), if the toy has not, and the card
   gamePics(kit, o) (below) makes the question's picture buttons, the hand and the finger; gameBits(kit) the little stars.
   Help that needs no asking: after GAME_AGAIN s with no choice the word is said again, after GAME_GLOW s the right picture
   glows and the word is said once more, after GAME_GO s the game does it itself (autoPick) with "Here is" and the word. So a
   round always reaches its end, also when nobody touches the screen. These seconds count only while nobody is speaking and the
   game is not paused; nothing on the screen shows them. */

const GAMES = [];
const GAME_CALLS = 8, GAME_MIN = 6, GAME_AGAIN = 7, GAME_GLOW = 14, GAME_GO = 24, GAME_WAIT = 5, GAME_OPEN = 3;
const GSTK_AT = [1, 3, 6, 10];                        // the rounds that give a game's 4 stickers
/* pairs inside one planet that look alike and are not in kid-words.json's never list: sheep-goat, cucumber-lettuce, bicycle-
   motorcycle, pencil-pen, black-yellow (the main app's own table, 09c-arcade.js), brown-black, bed-sofa, bowl-plate (by eye) */
const GAME_ALIKE = new Set([['v051', 'v063'], ['c062', 'n040'], ['d035', 'u102'], ['d053', 't026'], ['e082', 'e086'], ['e082', 'e087'],
  ['c029', 'c039'], ['c075', 'n086']].map(p => pairKey(p[0], p[1])));

const gameAllowed = (a, b) => a !== b && QP.allowed(a, b) && !GAME_ALIKE.has(pairKey(a, b));
const gameMates = id => { const w = word(id); return w ? planetWords(w.p).map(x => x.id).filter(x => ST.met(x) && gameAllowed(id, x)) : []; };
const gamePool = () => KW.words.map(w => w.id).filter(id => ST.met(id) && gameMates(id).length > 0);
const gamesOpen = () => GAMES.length > 0 && ST.won(KW.planets[0].id) && gamePool().length >= GAME_MIN;
const gamesNew = () => GAMES.every(g => g.free || ST.game(g.id)[0] === 0);      // none played yet: its button glows
const gameStars = right => (right >= 6 ? 3 : right >= 3 ? 2 : 1);      // of GAME_CALLS, right at the first pick; never 0

/* the pictures of one question, shuffled; the asked word always in it, 2 or 3 of them */
function gameOptions(id) {
  const m = shuffle(gameMates(id));
  let pick = m.slice(0, 1);
  if (ST.stars(id) > 0) {
    outer: for (let i = 0; i < m.length; i++) for (let j = i + 1; j < m.length; j++) if (gameAllowed(m[i], m[j])) { pick = [m[i], m[j]]; break outer; }
  }
  return shuffle([id].concat(pick));
}
/* the words of a round: those the games have called least since the module was mounted, then in review order (3.5: due and
   weak words first; read only), shuffled with no word twice in a row; a small pool comes round again */
let GAME_SEEN = new Map(), GAME_MID = -1;
function gameDeck(n) {
  if (GAME_MID !== MID) { GAME_MID = MID; GAME_SEEN = new Map(); }
  const seen = id => GAME_SEEN.get(id) || 0;
  const order = gamePool().map(id => reviewKey(id)).sort((a, b) => seen(a.id) - seen(b.id) || byReview(a, b)).map(x => x.id);
  const out = [];
  for (let i = 0; order.length && i < n; i++) out.push(order[i % order.length]);
  for (const id of out) GAME_SEEN.set(id, seen(id) + 1);
  return QP.noRepeat(out, null);
}

/* the games' own stickers: 24 + 4 x (the game's place in GAMES) + k. Owned is read from the rounds, so nothing new is saved */
const gameSticker = i => { const g = GAMES[Math.floor((i - 24) / 4)]; return i >= 24 && g ? g.stickers[(i - 24) % 4] || '' : ''; };
function gameStickerRows(body, size, fs) {
  for (const e of body.querySelectorAll('.kd-gstk')) { for (const c of e.querySelectorAll('canvas')) freeCanvas(c); e.remove(); }
  const rows = GAMES.filter(g => (g.free ? ST.game(g.id)[0] > 0 : gamesOpen()));       // a free game's: once it was played
  if (!rows.length) return;
  const grid = el('div', { class: 'kd-stk-grid' });
  rows.forEach(g => g.stickers.forEach((em, k) => {
    let c;
    if (ST.game(g.id)[0] >= GSTK_AT[k]) {
      c = UI.btn([UI.pic(em, size, 'tile'), UI.word(picWord('sticker', em), fs)], () => { FX.play('pop'); UI.anim(c, 'wiggle'); }, { cls: 'kd-stk-c kd-stk-own', sound: false });
    } else {
      const q = el('span', { class: 'kd-stk-q', 'aria-hidden': 'true' }, '?');
      q.style.width = size + 'px'; q.style.height = size + 'px';
      c = el('div', { class: 'kd-stk-c kd-stk-none' }, q);
    }
    c.setAttribute('data-gsticker', g.id + k);
    grid.append(c);
  }));
  body.append(el('div', { class: 'kd-gstk' }, [el('h2', { class: 'kd-gstk-t' }, 'Games'), grid]));
}

/* ---------- the Games screen: a card for each game ---------- */
SCREENS.games = box => {
  const map = UI.btn('\u2b05 Map', () => go('map'), { cls: 'kd-tomap' });
  const list = el('div', { class: 'kd-body kd-gm-body' });
  box.append(UI.top(map, el('h2', { class: 'kd-pl-title' }, 'Games'), null), list);
  if (!gamesOpen()) {                                 // too few words (only by a direct way here): the planets first
    list.append(UI.card([UI.captain(72), el('p', { class: 'kd-gm-t' }, 'New words first!'), UI.btn('\u2b05 Map', () => go('map'), { main: true, cls: 'kd-next' })], 'kd-gm-few'));
    return null;
  }
  const S = Math.max(96, Math.min(box.clientHeight > 900 ? 190 : 132, Math.floor(((box.clientHeight || 568) - 64 - 32 - 24) / 3) - 24));   // three cards on a 568 px phone
  for (const g of GAMES.filter(q => !q.free)) {
    const cv = el('canvas', { class: 'kd-gm-pic', 'aria-hidden': 'true' }), k = DPR();
    cv.width = cv.height = Math.round(S * k); cv.style.width = cv.style.height = S + 'px';
    const x = cv.getContext('2d');
    if (x) { x.setTransform(k, 0, 0, k, 0, 0); g.icon(x, S); }
    const b = UI.btn([cv, el('span', { class: 'kd-gm-r' }, [el('span', { class: 'kd-gm-n' }, g.name), UI.stars(ST.game(g.id)[1]), el('span', { class: 'kd-gm-p' }, '\u25b6 Play')])],
      () => go(g.screen), { cls: 'kd-gm', unlock: true, aria: g.name });
    b.setAttribute('data-game', g.id);
    list.append(b);
  }
  return null;
};



/* ---------- a game's screen ---------- */
function gameScreen(box, g, make) {
  if (!g.free && !gamesOpen()) { after(() => go('games'), 0); return null; }
  const gen = GEN, rm = UI.reduced(), deck = (g.deck || gameDeck)(GAME_CALLS), wordOf = g.word || word, optionsOf = g.options || gameOptions;
  const home = g.home || 'games', homeName = '\u2b05 ' + (g.homeName || 'Games');
  const live = () => gen === GEN && !!ROOT;
  const dots = el('div', { class: 'kd-dots kd-play-dots', 'aria-hidden': 'true' });
  const cnt = el('span', { class: 'kd-hud-n' }, '0');
  const cap = UI.captain(52), bub = el('div', { class: 'kd-gm-say', 'aria-live': 'polite' });
  const spk = UI.speaker({ size: 64, aria: 'Hear it again', say: slow => hear(slow) });
  const cv = el('canvas', { class: 'kd-lv-cv kd-gm-cv', 'aria-hidden': 'true' });
  const layer = el('div', { class: 'kd-gm-layer' });
  const veil = el('div', { class: 'kd-lv-over kd-gm-over' });
  const stage = el('div', { class: 'kd-stage kd-gm-stage' }, [layer, cv, veil]);
  box.classList.add('kd-gm-scr');
  const fingers = gameFingers(box);
  const leave = to => { if (kept && kept.got.length) go('sticker', { list: kept.got.slice(), to, soon: true }); else go(to[0], to[1]); };       // past the new stickers, if there are any
  box.append(UI.top(UI.back(() => leave([home, {}])), dots, el('div', { class: 'kd-hudc' }, [cnt, UI.word(picWord('hud', g.count), 13)])),
    el('div', { class: 'kd-gm-call' }, [cap, spk, bub]), stage);

  const x = cv.getContext('2d');
  let q = null, qi = -1, right = 0, n = 0, talk = 0, said = 0, sayMax = 0, wait = 0, idle = 0, t = 0, last = 0, paused = false, over = null, kept = null, W = 0, H = 0, danceIn = 0;

  /* the voice: every say goes through track(), so the captain's mouth, the pause of the help and the no-sound line follow it */
  function track(p, texts, slow) {
    let ms = 0;
    for (const s of texts) ms += AU.ms(s, slow);
    cap.talk(ms);
    talk++; said = 0; sayMax = ms / 1000 + 2.5;
    const me = q;
    return p.then(r => {
      if (!live()) return r;
      talk--;
      if (me && me === q && !me.done) { if (r.mute) bubble(me.w); else if (r.ok) bubble(null); }
      return r;
    });
  }
  const say = id => track(AU.sayLine(id), [voiceLine(id)]);
  const frame = (id, w) => track(AU.sayFrame(id, w), [voiceLine(id), w.he]);
  /* he speaks: a say is running, and not for longer than its clips and 2.5 s: a voice that never ends holds up no help */
  const speaks = () => talk > 0 && said < sayMax;
  const hear = slow => { if (paused || over) return false; if (q) sayWord(slow); else say('hello'); return true; };      // before the first question he says hello
  const sayWord = slow => track(AU.sayWord(q.w, slow), [q.w.he], slow);
  function bubble(w) {                                 // the captain's speech bubble: "?" while he asks; the Hebrew after a
    bub.textContent = '';                              // right pick, or when there is no sound (never on or by a picture)
    if (w) bub.append(UI.he(w.he), UI.tr(w.tr), ...(w.show ? [el('span', { class: 'kd-pw' }, w.show)] : [])); else bub.append(el('span', { class: 'kd-q', 'aria-hidden': 'true' }, '?'));
    bub.classList.toggle('on', !!w); bub.classList.toggle('kd-three', !!(w && w.show));
  }
  const drawDots = () => { dots.textContent = ''; for (let i = 0; i < GAME_CALLS; i++) dots.append(el('i', { class: i < qi || over ? 'on' : i === qi ? (q && q.done ? 'on' : 'cur') : '' })); };

  const kit = {
    rm, stage, layer, fingers, game: g,
    first: ST.game(g.id)[0] === 0,                      // the child's first round of this game: the pointing hand shows
    get q() { return q; },
    get n() { return n; },
    get qi() { return qi; },
    get right() { return right; },
    more: () => qi < GAME_CALLS - 1,
    say, talking: speaks,
    count(k) { n += Math.max(0, k | 0); cnt.textContent = String(n); },
    ask() {
      qi++; idle = 0; wait = 0;
      const id = deck[qi % deck.length], me = { id, w: wordOf(id), opts: optionsOf(id), open: false, done: false, first: true, hint: false, missed: [], age: 0 };
      q = me;
      let audio = true;
      try { audio = !!API.audio(); } catch (e) { audio = false; }
      bubble(audio ? null : me.w); drawDots();
      const where = voiceLine('where');
      if (!audio || !AU.hasClip(where)) { me.open = true; sayWord(false); return me; }
      say('where').then(r => { if (!live() || me !== q || me.open) return; me.open = true; if (!r.cut && !paused) sayWord(false); });
      return me;
    },
    pick(i) {
      const id = q && q.opts[i];
      if (!id || paused || over || !q.open || q.done || q.missed.includes(id)) return '';
      idle = 0;
      if (id === q.id) {
        q.done = true; wait = 0;
        if (q.first) right++;
        FX.play('right');
        frame(q.first ? AU.praise() : 'right', q.w);
        bubble(q.w); drawDots();
        return 'right';
      }
      q.first = false; q.hint = true; q.missed.push(id);
      FX.play('wrong');
      frame('almost', q.w);
      return 'wrong';
    },
    settled: () => !!q && q.done && (wait > GAME_WAIT || (wait > 1.2 && !speaks())),
    save() {
      if (kept) return;
      const stars = gameStars(right), was = ST.game(g.id)[0], at = GAMES.indexOf(g);
      ST.gameDone(g.id, stars);
      const now = ST.game(g.id)[0], got = [];
      GSTK_AT.forEach((r, k) => { if (was < r && now >= r) got.push(24 + 4 * at + k); });
      kept = { stars, got };
    },
    finish() {
      if (over) return;
      kit.save();
      const stars = kept.stars;
      over = { stars, got: kept.got };
      drawDots();
      FX.play('win'); say(g.end || 'safe');
      if (g.endWord) bubble(Object.assign({ show: g.endWord.en }, g.endWord));
      if (REW.dance()) danceIn = 1.8;                   // 5.3's alien dance, at the same odds as after a level
      const st = el('div', { class: 'kd-lv-stars', 'aria-hidden': 'true' }, [0, 1, 2].map(i => el('i', { class: i < stars ? 'on' : '' }, i < stars ? '\u2605' : '\u2606')));
      st.append(UI.word(stars + ' ' + picWord('reward', stars === 1 ? 'star' : 'stars'), 14));
      const c = UI.card([st, UI.btn('\u21bb Again', () => leave([g.screen, {}]), { main: true, unlock: true, cls: 'kd-lv-next' }), UI.btn(homeName, () => leave([home, {}]), { cls: 'kd-lv-emap' })], 'kd-lv-endcard kd-gm-end');
      c.setAttribute('data-stars', String(stars));
      show(c); gameCalm(c);
    },
    get over() { return !!over; },
    dancing: () => !!over && over.dance === true,
  };
  const show = c => { veil.textContent = ''; if (c) veil.append(c); veil.classList.toggle('on', !!c); stage.classList.toggle('kd-gm-off', !!c); };      // no half-covered picture beside a card

  function pause() {
    if (paused || over) return;
    paused = true; last = 0;
    AU.stop(); cap.hush();
    show(UI.card([el('h2', { class: 'kd-lv-ptitle' }, 'Paused'), UI.btn('\u25b6 Play', resume, { main: true, unlock: true, cls: 'kd-lv-play' }), UI.btn(homeName, () => leave([home, {}]), { cls: 'kd-lv-emap' })], 'kd-gm-pause'));
  }
  function resume() {
    if (!paused) return;
    paused = false; show(null); last = 0;
    if (!RAF) RAF = requestAnimationFrame(loop);
    if (q && !q.done) { q.open = true; sayWord(false); }        // the word again, inside this tap (F6)
  }

  const G = make(kit);
  function layout() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h || (w === W && h === H)) return;
    W = w; H = h;
    const k = Math.min(DPR(), 2, Math.sqrt(3e6 / (W * H)));       // at most 3 million pixels (a kiosk's screen)
    cv.width = Math.round(W * k); cv.height = Math.round(H * k);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    if (x) x.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
    G.layout(W, H);
    if (paused) draw();
  }
  function tick(dt) {                                  // dt seconds of the game (0.1 at most: a long gap is one small step)
    if (paused) return;
    dt = Math.max(0, Math.min(0.1, dt));
    t += dt;
    if (q) q.age += dt;
    said += dt;
    if (q && !q.open && q.age > GAME_OPEN) { q.open = true; sayWord(false); }     // a "where" that never ends keeps nobody waiting: the word now
    if (q && q.done) wait += dt;
    if (q && q.open && !q.done && !over && !speaks()) {
      const b = idle;
      idle += dt;
      if (b < GAME_AGAIN && idle >= GAME_AGAIN) sayWord(false);
      else if (b < GAME_GLOW && idle >= GAME_GLOW) { q.hint = true; q.first = false; sayWord(false); }
      else if (idle >= GAME_GO) {
        const i = q.opts.indexOf(q.id);
        q.first = false; q.done = true; wait = 0;
        frame('here', q.w); bubble(q.w); drawDots();
        G.autoPick(i);
      }
    }
    if (danceIn > 0 && (danceIn -= dt) <= 0) { over.dance = true; FX.play('dance'); }
    for (let left = dt; left > 1e-6; left -= 1 / 60) G.step(Math.min(left, 1 / 60));
  }
  function draw() { if (x && W) { x.clearRect(0, 0, W, H); G.draw(x, W, H, t); } }
  function loop(ts) {
    RAF = 0;
    if (!live()) return;
    try {
      RAF = requestAnimationFrame(loop);
      const dt = last ? (ts - last) / 1000 : 0;
      last = ts;
      let hold = false;
      
      if (!hold) tick(dt);
      if (live()) draw();
      if (paused) { cancelAnimationFrame(RAF); RAF = 0; }          // behind "Paused" the picture stands: no more frames until Play
    } catch (e) { cancelAnimationFrame(RAF); RAF = 0; fail(e); }
  }
  
  bubble(null); drawDots(); layout();
  say('go');                                            // "Let's go!", inside the tap that opened the game (F6)
  try { UI.loading(spk, Promise.resolve(API.preload([...new Set(deck)].map(id => wordOf(id).he)))); } catch (e) { /* the app's preload never throws */ }
  RAF = requestAnimationFrame(loop);
  
  return {
    hide: pause,
    resize: layout,
    key(k) {
      if (k === 'Escape') { if (over || paused) return false; pause(); return true; }
      if (paused || over) return false;
      if (k === 'r' || k === 'R') return hear(false);
      if (k === 'Enter' || k === ' ' || k === 'Spacebar') {
        const a = ROOT && ROOT.activeElement;
        if ((a && a.tagName === 'BUTTON')) return false;
        return hear(false);
      }
      return G.key ? !!G.key(k) : false;
    },
  };
}

/* a card that comes up while a child is tapping away (at a dancing girl, say): its buttons wait for a calm moment, 0.6 s without a
   finger on the glass, 2.5 s at most. So nobody taps the stars or a new sticker away unseen */
function gameCalm(card) {
  const t0 = Date.now();
  let last = t0;
  card.classList.add('kd-gm-soon');
  ON(ROOT, 'pointerdown', () => { last = Date.now(); }, true);
  const look = () => { const n = Date.now(); if (n - last >= 600 || n - t0 >= 2500 || n < t0) card.classList.remove('kd-gm-soon'); else after(look, 100); };
  after(look, 600);
}

/* ---------- the fingers on a game's whole screen, each by its pointerId ----------
   Children hold a phone with a thumb on the glass, or steer with one hand and tap with the other. So a slide is a finger's own
   (14 px or more), never made of two fingers. And a browser sends no click for a second finger's tap, nor for a tap right after
   a quick slide: when a finger lifts from a button without a slide and no click has come after 80 ms, the button is
   clicked here; a click that still comes later is dropped. This holds for every button on the screen: pictures, Back,
   Hear, the cards.   F.get(id) {x, y, slid, b};  F.slidOn(b): the last finger on that button slid */
function gameFingers(box) {
  const M = new Map(), SL = new WeakMap(), F = { get: id => M.get(id), slidOn: b => !!SL.get(b) };
  const T = new Map();                                 // each button's taps whose click has not come: {done: clicked here, t: when}
  const wait = b => { const l = (T.get(b) || []).filter(q => !q.done || Date.now() - q.t < 500); T.set(b, l); return l; };
  let own = false;
  const btn = e => (e.target && e.target.closest ? e.target.closest('button') : null);
  ON(box, 'pointerdown', e => { const b = btn(e); if (b) SL.set(b, false); M.set(e.pointerId, { x: e.clientX, y: e.clientY, slid: false, b }); }, true);
  ON(box, 'pointermove', e => {
    const f = M.get(e.pointerId);
    if (!f) return;
    if (e.pointerType === 'mouse' && !e.buttons) { M.delete(e.pointerId); return; }           // it was let go outside
    if (!f.slid && Math.hypot(e.clientX - f.x, e.clientY - f.y) > 14) f.slid = true;
  }, true);
  ON(box, 'pointercancel', e => { M.delete(e.pointerId); }, true);
  ON(box, 'pointerup', e => {
    const f = M.get(e.pointerId);
    M.delete(e.pointerId);
    if (!f) return;
    if (f.b) SL.set(f.b, f.slid);
    if (f.slid || !f.b || e.pointerType === 'mouse' || btn(e) !== f.b) return;
    const tap = { done: false, t: 0 };
    wait(f.b).push(tap);
    after(() => {
      if (!wait(f.b).includes(tap) || !box.contains(f.b)) return;            // its click has come
      tap.done = true; tap.t = Date.now(); own = true;
      try { f.b.click(); } finally { own = false; }
    }, 80);
  }, true);
  ON(box, 'click', e => {
    const b = btn(e);
    if (own || !b || !e.detail) return;                 // ours, or a key's
    const l = wait(b), tap = l.find(q => !q.done) || l[0];
    if (!tap) return;
    l.splice(l.indexOf(tap), 1);                        // a click belongs to one tap on that button, whatever other fingers do
    if (tap.done) { e.stopPropagation(); e.preventDefault(); }                  // that tap was clicked here already
  }, true);
  return F;
}

/* ---------- the question's pictures, the hand and the finger: the same in every game ----------
   o: pick(i)            the child picked picture i (inside its click)
      asking()           true while a pick is possible
      finger(x, y, down, id) a finger off the pictures, in px of the stage: down true = just put down, false = sliding
      each               true: every finger on the field acts (else only the one that began to steer last)
     above              true: the pointing hand stands over the picture (its place under it is off the stage)
   A slide never picks, also when it ends on a picture. The canvas lies over the pictures and lets every touch through.
     P.fresh(size)       buttons for kit.q's pictures;  P.place(i, cx, top, size) puts one there
     P.x[i], P.top[i], P.size     where they are;  P.dy[i] a small sway of its own (P.view applies it)
     P.view(y, a)        each step: the row moved by y px, its opacity a; the glow and the hand
     P.light(x, t)       on the canvas: the thick light round the right one after a miss
     P.right(i), P.wrong(i), P.clear()     the picture opens and the others go; it dims; all gone */
function gamePics(kit, o) {
  const box = el('div', { class: 'kd-jb-pics' });
  const tap = UI.word(picWord('ui', 'tap'), 14), pt = el('span', { class: 'kd-jb-pt' }, o.above ? '\ud83d\udc47' : '\ud83d\udc46');
  const hand = el('div', { class: 'kd-jb-hand' + (o.above ? ' kd-down' : ''), 'aria-hidden': 'true' }, o.above ? [tap, pt] : [pt, tap]), T = kit.game;
  let t0 = 0, y0 = 0;
  kit.layer.append(box);
  const at = e => { const r = kit.stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const P = {
    btns: [], x: [], top: [], dy: [], size: 0, slid: false, at,
    fresh(size) {
      P.clear(); P.size = size;
      kit.q.opts.forEach((id, i) => {
        const b = UI.btn(T.tile ? T.tile(id, size) : UI.tile(word(id).emoji, size, picWord('word', id)), () => { if (!kit.fingers.slidOn(b)) o.pick(i); }, { cls: 'kd-picb', aria: 'Picture ' + (i + 1), sound: false });
        b.setAttribute('data-word', id);
        P.btns.push(b); P.dy.push(0); box.append(b);
      });
      if (kit.first && kit.qi === 0) kit.stage.append(hand);          // over the canvas
    },
    place(i, cx, top, size) {
      const b = P.btns[i];
      P.x[i] = cx; P.top[i] = top; P.size = size;
      if (parseFloat(b.style.width) !== size) { if (T.retile) T.retile(b, kit.q.opts[i], size); else UI.retile(b, word(kit.q.opts[i]).emoji, size); }
      b.style.left = Math.round(cx - size / 2) + 'px'; b.style.top = Math.round(top) + 'px';
    },
    clear() { for (const c of box.querySelectorAll('canvas')) freeCanvas(c); box.textContent = ''; P.btns = []; P.dy = []; hand.remove(); },
    right(i) { P.btns.forEach((b, j) => { b.classList.remove('kd-hint'); b.classList.add(i === j ? 'kd-jb-open' : 'kd-jb-out'); }); },
    wrong(i) { const b = P.btns[i]; b.disabled = true; b.classList.add('kd-miss'); UI.anim(b, 'shake'); },
    early(i) { if (P.btns[i]) UI.anim(P.btns[i], 'pop'); },          // "where" is still being said
    hush() { hand.remove(); },
    hinted() { const q = kit.q; return q && q.hint && !q.done && o.asking() ? q.opts.indexOf(q.id) : -1; },
    view(dt, y, a) {
      const q = kit.q;
      if (!q || !P.btns.length) return;
      t0 += dt; y0 = y;
      box.style.transform = y ? 'translateY(' + y.toFixed(1) + 'px)' : '';
      box.style.opacity = a < 1 ? String(a) : '';
      P.btns.forEach((b, i) => { b.style.marginTop = P.dy[i] ? P.dy[i].toFixed(1) + 'px' : ''; });
      const h = P.hinted();
      if (h >= 0 && !P.btns[h].classList.contains('kd-hint')) { P.btns[h].classList.add('kd-hint'); if (!hand.parentNode) kit.stage.append(hand); }
      if (hand.parentNode) {
        hand.style.display = q.open && !q.done && o.asking() ? '' : 'none';
        const i = h >= 0 ? h : [...P.x.keys()].slice(0, q.opts.length).sort((m, n) => P.x[m] - P.x[n])[Math.floor(t0 / 0.9) % q.opts.length];
        hand.style.left = Math.round(P.x[i]) + 'px'; hand.style.top = Math.round(o.above ? P.top[i] - 54 : P.top[i] + P.size + 2) + 'px';
      }
    },
    light(x, t) {
      const h = P.hinted();
      if (h < 0) return;
      const w = kit.rm ? 0 : (1 + Math.sin(t * 5.3)) * 3, p = P.size;
      for (const [lw, col] of [[14 + w, 'rgba(255,209,102,0.45)'], [8, KC.yellow], [3, KC.white]]) { x.strokeStyle = col; x.lineWidth = lw; roundRectAt(x, P.x[h] - p / 2 - 3, P.top[h] - 3 + P.dy[h] + y0, p + 6, p + 6, p * 0.19); x.stroke(); }
    },
    key(k) { const i = +k - 1; if (!(i >= 0 && i < P.btns.length) || !o.asking()) return false; o.pick(i); return true; },
  };
  /* the fingers on the field (gameFingers follows them): each has its own slide. In a game with one thing to steer the finger that
     began to steer last does so; when it lifts, the one before goes on. With o.each every finger acts (popping) */
  let steer = [];
  const act = (e, first) => { if (!kit.over && (o.each || steer[steer.length - 1] === e.pointerId)) o.finger(...at(e), first, e.pointerId); };
  ON(kit.stage, 'pointerdown', e => {
    steer = steer.filter(id => id !== e.pointerId);
    if (e.target && e.target.closest && e.target.closest('button')) return;
    steer.push(e.pointerId); act(e, true);
  });
  ON(kit.stage, 'pointermove', e => {
    const f = kit.fingers.get(e.pointerId);
    if (!f || !f.slid) return;
    if (!steer.includes(e.pointerId)) steer.push(e.pointerId);        // it began on a picture and slides now
    P.slid = true; act(e, false);
  });
  for (const k of ['pointerup', 'pointercancel']) ON(kit.stage, k, e => { steer = steer.filter(id => id !== e.pointerId); });
  return P;
}

/* little stars that fly apart; none with less motion */
function gameBits(kit) {
  let L = [];
  return {
    add(x, y, n, v, col) { if (!kit.rm) for (let i = 0; i < n && L.length < 160; i++) { const a = 6.283 * i / n; L.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0.55, col: col || RAINBOW[i % 6] }); } },
    step(dt) { for (const b of L) { b.t -= dt; b.x += b.vx * dt; b.y += b.vy * dt; } L = L.filter(b => b.t > 0); },
    draw(x) { for (const b of L) starAt(x, b.x, b.y, 6 * Math.min(1, b.t * 3), b.col); },
    get n() { return L.length; },
  };
}
/* while pictures are up, a game's sky is drawn under the line y only: nothing ever lies on a picture */
function gameUnder(x, on, y, W, H) { x.save(); if (on) { x.beginPath(); x.rect(0, y, W, H - y); x.clip(); } }
const GAME_FRIENDS = ['wobbler', 'zoomer', 'chonk'];
/* the golden or rainbow moment of a round: a ring over the stage (p 0-1), a soft flash with less motion */
function gameRing(x, kit, cx, cy, p, W, H) {
  if (p < 0 || p > 1) return;
  if (kit.rm) { x.fillStyle = 'rgba(255,209,102,' + (0.2 * (1 - p)).toFixed(3) + ')'; x.fillRect(0, 0, W, H); } else LD.waveRing(x, cx, cy, p * W, 1 - p);
}
/* the size of a picture: 96 px at least, 270 at most */
const gamePicSize = (W, H) => Math.max(96, Math.floor(Math.min((W - 8) / 3 - 8, 270, H * 0.36)));


/* === 41-jelly.js === */
/* ---------- Kids mini-game 1: Jelly Bounce (notes/games/SPEC-GAMES.md 10; Word Bricks' sister in Kids) ----------
   Goofy aliens jumped into the snack jelly and got stuck. A wall of jelly hangs from the top, one layer for each question: 2 or
   3 picture blocks in it and jelly cubes round them. Under it a robot holds a trampoline, and on it bounces a green alien.
   - The child hears a word and taps its picture: the alien boings up to that block. The right one opens, the friend stuck
     behind it floats home giggling, the rest of the layer tumbles down as jelly, and the next layer slides in. A wrong one only
     wobbles: the word comes again and the right one glows.
   - The toy beside it: a finger that slides moves the robot. The alien bounces along and pops the jelly cubes over him; the
     robot catches what falls, and the count grows. Jelly that is not caught splashes and is gone: nothing is lost by it.
     With JB_HAT pieces the alien gets a party hat, with JB_RAINBOW his stripes.
   - A bounce never answers: he turns under a picture and touches it only when the child picked it. So a hit is a decision.
   - The right picture after a miss has a thick light round it and the hand with "Tap". One layer of a round is golden (twice the jelly, a rainbow ring); behind the last picture sits Big Muncho.
   The phases of S.ph: 'go' (the captain's "Let's go!"), 'slide' (a layer comes in), 'ask', 'fly' (to the picked block), 'open',
   'bye' (Big Muncho floats home), 'end'. Only step(dt) moves them. Every length is a share of the stage, so it fits any host. */

const JB_HAT = 10, JB_RAINBOW = 25, JB_FLY = 0.36, JB_SLIDE = 0.45, JB_BYE = 2.4, JB_BOUNCE = 1.05;

GAMES.push({
  id: 'jb', name: 'Jelly Bounce', screen: 'jelly', count: 'jelly', stickers: ['\ud83c\udfaa', '\ud83c\udfa1', '\ud83c\udfa0', '\ud83c\udfb3'],
  icon(x, s) {                                          // jelly cubes over the alien on his trampoline
    x.fillStyle = KC.floor; roundRectAt(x, 0, 0, s, s, s * 0.14); x.fill();
    for (let i = 0; i < 8; i++) if (i !== 5) jbCube(x, s * (0.09 + 0.21 * (i % 4)), s * (0.08 + 0.17 * (i >> 2)), s * 0.19, s * 0.15, RAINBOW[(i * 2 + (i >> 2)) % 6]);
    LD.alien(x, 'wobbler', s * 0.5, s * 0.57, s * 0.3, 0, {});
    jbRobot(x, s * 0.5, s * 0.97, s * 0.5, 0.5);
  },
});

function jbCube(x, l, t, w, h, col, a) {                 // one jelly cube with its shine
  x.save();
  x.globalAlpha = a === undefined ? 0.92 : a;
  roundRectAt(x, l + 1, t + 1, w - 2, h - 2, Math.min(w, h) * 0.28); x.fillStyle = col; x.fill();
  x.fillStyle = 'rgba(255,255,255,0.35)';
  roundRectAt(x, l + w * 0.16, t + h * 0.14, w * 0.42, h * 0.16, h * 0.08); x.fill();
  x.fillStyle = 'rgba(20,18,58,0.12)';
  roundRectAt(x, l + 1, t + h * 0.72, w - 2, h * 0.28 - 1, Math.min(w, h) * 0.14); x.fill();
  x.restore();
}
/* the robot with his trampoline: (cx, base) the middle of his feet, w the trampoline's width, sag 0-1 how far it is pressed */
function jbRobot(x, cx, base, w, sag) {
  const h = w * 0.62, top = base - h, bw = w * 0.4, bh = h * 0.5, by = base - bh - h * 0.06;
  x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
  x.fillStyle = KC.soft;                                // wheels
  for (const d of [-0.3, 0.3]) { x.beginPath(); x.arc(cx + d * bw, base - h * 0.05, h * 0.07, 0, 2 * Math.PI); x.fill(); }
  x.strokeStyle = KC.soft; x.lineWidth = Math.max(2, w * 0.04);      // arms
  x.beginPath(); x.moveTo(cx - bw * 0.45, by + bh * 0.5); x.lineTo(cx - w * 0.46, top); x.moveTo(cx + bw * 0.45, by + bh * 0.5); x.lineTo(cx + w * 0.46, top); x.stroke();
  roundRectAt(x, cx - bw / 2, by, bw, bh, bh * 0.28); x.fillStyle = KC.teal; x.fill();
  x.fillStyle = KC.white;
  for (const d of [-0.2, 0.2]) { x.beginPath(); x.arc(cx + d * bw, by + bh * 0.42, bh * 0.2, 0, 2 * Math.PI); x.fill(); }
  x.fillStyle = KC.space;
  for (const d of [-0.2, 0.2]) { x.beginPath(); x.arc(cx + d * bw, by + bh * 0.34, bh * 0.1, 0, 2 * Math.PI); x.fill(); }      // he looks up
  x.strokeStyle = KC.space; x.lineWidth = Math.max(1.2, w * 0.018);
  x.beginPath(); x.arc(cx, by + bh * 0.66, bh * 0.14, 0.1 * Math.PI, 0.9 * Math.PI); x.stroke();
  x.strokeStyle = KC.pink; x.lineWidth = Math.max(4, w * 0.075);     // the cloth
  x.beginPath(); x.moveTo(cx - w / 2, top); x.quadraticCurveTo(cx, top + sag * h * 0.42, cx + w / 2, top); x.stroke();
  x.fillStyle = KC.yellow;
  for (const d of [-0.5, 0.5]) { x.beginPath(); x.arc(cx + d * w, top, w * 0.05, 0, 2 * Math.PI); x.fill(); }
  x.restore();
}

SCREENS.jelly = box => gameScreen(box, GAMES.find(g => g.id === 'jb'), kit => {
  const S = { ph: 'go', t: 0, layer: null, drops: [], friends: [], ring: -1, fly: null, gold: 2 + Math.floor(Math.random() * 4),
    al: { x: 0, y: 0, u: 0.3, base: 0, top: 0, sq: 0, from: null }, rob: { x: 0, to: 0, sag: 0 }, popAt: 0 };
  const D = { W: 0, H: 0 };                              // the layout, in px of the stage
  const bits = gameBits(kit);
  /* the finger: a slide moves the robot, a tap on a picture picks it */
  const P = gamePics(kit, { pick, asking: () => S.ph === 'ask', finger: x => { S.rob.to = Math.max(D.rw / 2, Math.min(D.W - D.rw / 2, x)); } });

  /* ---- a layer: 3 columns; a picture in as many as the question has, jelly cubes everywhere else ---- */
  function newLayer() {
    const q = kit.q, n = q.opts.length, cols = shuffle([0, 1, 2]).slice(0, n);
    const L = S.layer = { slots: [null, null, null], cubes: [], col: kit.qi, gold: kit.qi === S.gold, y: 1 };
    cols.forEach((c, i) => { L.slots[c] = { i, above: Math.random(), gone: false }; });
    P.fresh(D.p);
    place(true);
  }
  /* put the layer on the stage; fresh: make its cubes (else only move those that are left) */
  function place(fresh) {
    const L = S.layer;
    if (!L || !D.W) return;
    for (let c = 0; c < 3; c++) {
      const s = L.slots[c], l = D.x0 + c * D.sw;
      const rows = s ? D.k : D.k + Math.max(1, Math.round(D.p / D.ch)), h = s ? D.ch : D.wall / rows;
      const above = s ? Math.round(s.above * D.k) : 0;
      if (s) {
        s.x = l + D.sw / 2; s.t = D.y0 + above * D.ch; s.y = s.t + D.p / 2;
        P.place(s.i, s.x, s.t, D.p);
      }
      if (fresh) for (let r = 0; r < rows; r++) for (let k = 0; k < 3; k++) L.cubes.push({ c, r, k, on: true });
      for (const q of L.cubes) if (q.c === c) {
        const under = s && q.r >= above;
        q.w = D.sw / 3; q.h = h; q.x = l + q.k * q.w; q.y = D.y0 + q.r * h + (under ? D.p : 0); q.open = !s || under;
        if (q.r >= rows) q.on = false;
      }
    }
    for (const q of L.cubes) q.hue = L.gold ? KC.yellow : RAINBOW[(L.col + (q.r + q.k + q.c) % 2 * 3) % 6];
  }

  function layout(W, H) {
    const was = D.W, f = was ? W / was : 0;
    D.W = W; D.H = H; D.x0 = 4; D.y0 = 6;
    D.sw = (W - 8) / 3;
    D.p = gamePicSize(W, H);                      // a picture block: 96 px at least
    D.k = Math.max(1, Math.min(3, Math.floor((H * 0.47 - D.p) / (D.sw / 3))));               // rows of cubes beside it
    D.ch = Math.max(14, Math.min(D.sw / 3, (H * 0.52 - D.p) / D.k));
    D.wall = D.p + D.k * D.ch;
    D.rw = Math.max(76, Math.min(210, W * 0.26, (H - D.wall) * 0.7)); D.rh = D.rw * 0.62;
    D.floor = H - 6; D.pad = D.floor - D.rh;                                                 // the trampoline's height
    D.a = Math.max(30, Math.min(110, W * 0.14, (D.pad - D.wall) * 0.6));                      // the alien's size
    S.rob.x = f ? S.rob.x * f : W / 2; S.rob.to = f ? S.rob.to * f : W / 2; S.al.x = f ? S.al.x * f : W / 2;
    if (!was) { S.al.base = D.pad; S.al.top = apex(); }
    S.al.base = Math.min(S.al.base, D.floor);
    if (S.layer) place(false);
  }
  /* how high this bounce goes: to the lowest cube over him; else he turns before the wall. Never up to a picture */
  function apex() {
    const L = S.layer, r = D.a / 2;
    const free = D.y0 + D.wall + r + (D.pad - D.wall) * 0.16;
    if (!L || S.ph === 'slide' || S.ph === 'go') return free;
    let best = null;
    for (const q of L.cubes) if (q.on && q.open && S.al.x >= q.x && S.al.x < q.x + q.w && (!best || q.y > best.y)) best = q;
    S.aim = best;
    return best ? best.y + best.h + r * 0.8 : free;
  }

  /* ---- jelly ---- */
  function drop(q, delay, wild) {
    const n = S.layer && S.layer.gold ? 2 : 1;
    for (let i = 0; i < n; i++) if (S.drops.length < 70) S.drops.push({ x: q.x + q.w / 2, y: q.y + q.h / 2, vx: (Math.random() - 0.5) * D.W * (wild ? 0.5 : 0.22), vy: -D.H * 0.12 * Math.random(), r: Math.min(D.sw * 0.085, 15), col: q.hue, d: delay + i * 0.12 });
  }
  function popCube(q) { q.on = false; FX.play('pop'); drop(q, 0, false); }

  /* ---- the pick ---- */
  function fly(i, res) {
    const s = S.layer.slots.find(z => z && z.i === i);
    S.ph = 'fly'; S.t = 0; S.fly = { s, i, res, x: S.al.x, y: S.al.y };
    FX.play('place'); P.hush();
  }
  function pick(i) {
    if (S.ph !== 'ask') return;
    const res = kit.pick(i);                              // the voice starts here, inside the tap (F6)
    if (res) fly(i, res); else P.early(i);
  }
  function landOn(f) {                                    // he is at the block
    if (f.res === 'wrong') {
      P.wrong(f.i);
      S.ph = 'ask'; S.t = 0; fall();
      return;
    }
    S.ph = 'open'; S.t = 0;
    P.right(f.i);
    FX.play('giggle');
    bits.add(f.s.x, f.s.y, 16, D.W * 0.3);
    const last = !kit.more();
    S.friends.push({ kind: last ? 'boss' : GAME_FRIENDS[kit.qi % 3], x: f.s.x, y: f.s.y, t: 0, s: last ? D.p * 0.95 : D.p * 0.6, wait: last });
    if (S.layer.gold) { S.ring = 0; S.ringAt = [f.s.x, f.s.y]; FX.play('wave'); }
    const c = S.layer.cubes.filter(q => q.on), keep = kit.rm ? 6 : c.length;
    shuffle(c).forEach((q, i) => { if (i < keep) drop(q, 0.15 + i * 0.05, true); q.on = false; });
    fall();
  }
  function fall() { const a = S.al; a.from = { x: a.x, y: a.y }; a.u = 0.5; a.top = a.y; }        // from where he is, down again

  /* ---- one step ---- */
  function step(dt) {
    S.t += dt;
    const a = S.al, r = S.rob, v = D.W * 2.6 * dt, dx = r.to - r.x;
    r.x += Math.abs(dx) <= v ? dx : Math.sign(dx) * v;
    r.sag = Math.max(0, r.sag - dt * 4);
    if (S.ph === 'fly') {
      const f = S.fly, p = Math.min(1, S.t / JB_FLY), e = 1 - (1 - p) * (1 - p);
      a.x = f.x + (f.s.x - f.x) * e; a.y = f.y + (f.s.y - f.y) * e;
      if (p >= 1) landOn(f);
    } else {                                              // he bounces, and drifts to the robot
      const w = D.W * 1.5 * dt, ax = r.x - a.x, u0 = a.u;
      const nx = a.x + (Math.abs(ax) <= w ? ax : Math.sign(ax) * w);
      /* high up beside a picture he waits until he is under it: no bounce ever touches one */
      const wall = S.ph === 'ask' && S.layer.slots.some(z => z && Math.abs(nx - z.x) < D.p / 2 + 2 && a.y - D.a / 2 < z.t + D.p && a.y > z.t && Math.abs(nx - z.x) < Math.abs(a.x - z.x));
      if (!wall) a.x = nx;
      a.u += dt / (kit.rm ? JB_BOUNCE * 1.4 : JB_BOUNCE);
      if (u0 < 0.5 && a.u >= 0.5 && S.aim && S.aim.on && S.ph === 'ask' && Math.abs(a.x - S.aim.x - S.aim.w / 2) <= S.aim.w && a.y - S.aim.y - S.aim.h < D.a * 1.2) popCube(S.aim);
      if (a.u >= 1) {
        const on = Math.abs(a.x - r.x) < D.rw / 2;
        a.u = 0; a.base = on ? D.pad : D.floor; a.top = apex();
        if (on) r.sag = 1;
        a.sq = 1;
      }
      const base = a.base - D.a * 0.42;
      const y0 = a.y;
      a.y = base - (base - a.top) * 4 * a.u * (1 - a.u);
      if (S.ph === 'ask') for (const z of S.layer.slots) {              // rising under a picture that hangs lower than this bounce goes: he turns there
        const low = z && z.t + D.p + D.a / 2;
        if (z && Math.abs(a.x - z.x) < D.p / 2 + 2 && y0 >= low - 1 && a.y < low) a.y = low;
      }
      a.sq = Math.max(0, a.sq - dt * 5);
    }
    const g = D.H * 0.95;
    S.popAt -= dt;
    for (const d of S.drops) {
      if (d.d > 0) { d.d -= dt; continue; }
      if (d.gone) { d.gone += dt; continue; }
      d.vy += g * dt; d.x += d.vx * dt; d.y += d.vy * dt;
      if (d.x < d.r) { d.x = d.r; d.vx = Math.abs(d.vx); } else if (d.x > D.W - d.r) { d.x = D.W - d.r; d.vx = -Math.abs(d.vx); }
      if (d.vy > 0 && d.y >= D.pad - d.r && d.y < D.pad + D.rh * 0.5 && Math.abs(d.x - r.x) < D.rw / 2 + d.r) {
        d.gone = 9; const n0 = kit.n; kit.count(1); r.sag = Math.max(r.sag, 0.5);
        if (S.popAt <= 0) { FX.play('pop'); S.popAt = 0.09; }
        if ((n0 < JB_HAT && kit.n >= JB_HAT) || (n0 < JB_RAINBOW && kit.n >= JB_RAINBOW)) { FX.play('up'); bits.add(a.x, a.y, 12, D.W * 0.3); }
      } else if (d.y > D.floor - d.r) { d.y = D.floor - d.r; d.gone = 0.001; }
    }
    S.drops = S.drops.filter(d => !(d.gone > 0.4));
    bits.step(dt);
    for (const f of S.friends) if (!f.wait) f.t += dt;
    S.friends = S.friends.filter(f => f.t < (f.kind === 'boss' ? JB_BYE : 1.7));
    if (S.ring >= 0 && (S.ring += dt / 0.9) > 1) S.ring = -1;
    if (S.layer) S.layer.y = S.ph === 'slide' ? Math.max(0, 1 - S.t / JB_SLIDE) : 0;

    if (S.ph === 'go') { if (S.t > 0.5 && (!kit.talking() || S.t > 2.5)) next(); }
    else if (S.ph === 'slide') { if (S.t >= JB_SLIDE) S.ph = 'ask'; }
    else if (S.ph === 'open' && S.t > (kit.more() ? 1.5 : 1.1) && kit.settled()) {
      if (kit.more()) next();
      else { S.ph = 'bye'; S.t = 0; kit.save(); P.clear(); for (const f of S.friends) f.wait = false; kit.say('bye'); FX.play('giggle'); }
    } else if (S.ph === 'bye' && S.t > JB_BYE) { S.ph = 'end'; S.layer = null; kit.finish(); }
    if (S.layer) P.view(dt, kit.rm ? 0 : -S.layer.y * (D.wall + 12), kit.rm ? 1 - S.layer.y : 1);
  }
  function next() { kit.ask(); S.ph = 'slide'; S.t = 0; newLayer(); }
  function draw(x, W, H, t) {
    const L = S.layer, tt = t * 1000;
    for (let i = 0; i < 26; i++) {                                                                        // space under the wall: far stars (never on a picture)
      const sx = ((i * 0.618) % 1) * W, sy = D.y0 + D.wall + 8 + ((i * 0.377 + 0.1) % 1) * (D.floor - D.y0 - D.wall - 18);
      x.fillStyle = i % 5 ? KC.white : KC.yellow; x.globalAlpha = 0.35 + (kit.rm ? 0 : 0.25 * Math.sin(tt / 700 + i * 2));
      x.beginPath(); x.arc(sx, sy, i % 4 ? 1 : 1.8, 0, 2 * Math.PI); x.fill();
    }
    x.globalAlpha = 1;
    x.fillStyle = 'rgba(29,26,76,0.55)'; roundRectAt(x, 4, D.floor - 6, W - 8, 10, 5); x.fill();       // the floor
    if (L) {
      const off = kit.rm ? 0 : -L.y * (D.wall + 12);
      x.globalAlpha = kit.rm ? 1 - L.y : 1;
      if (S.ph !== 'open' && S.ph !== 'bye') for (const s of L.slots) if (s) {                           // the jelly round each picture
        x.strokeStyle = L.gold ? KC.yellow : RAINBOW[L.col % 6]; x.lineWidth = 5;
        roundRectAt(x, s.x - D.p / 2 - 1, s.t - 1 + off, D.p + 2, D.p + 2, D.p * 0.17); x.stroke();
      }
      const a = x.globalAlpha;
      for (const q of L.cubes) if (q.on) jbCube(x, q.x, q.y + off, q.w, q.h, q.hue, 0.92 * a);
      P.light(x, t);
      x.globalAlpha = 1;
    }
    x.save();
    if (L && (S.ph === 'ask' || S.ph === 'slide')) {                                                     // jelly that flies past a picture, and the tip of his party hat, pass behind it
      x.beginPath(); x.rect(0, 0, W, H);
      for (const s of L.slots) if (s) x.rect(s.x - D.p / 2, s.t, D.p, D.p);
      x.clip('evenodd');
    }
    for (const d of S.drops) {
      if (d.d > 0 || d.gone >= 9) continue;
      x.fillStyle = d.col; x.globalAlpha = d.gone ? Math.max(0, 1 - d.gone / 0.4) : 1;
      x.beginPath();
      if (d.gone) x.ellipse(d.x, D.floor - 2, d.r * (1 + d.gone * 3), d.r * 0.35, 0, 0, 2 * Math.PI); else x.arc(d.x, d.y, d.r, 0, 2 * Math.PI);
      x.fill();
      if (!d.gone) { x.fillStyle = 'rgba(255,255,255,0.45)'; x.beginPath(); x.arc(d.x - d.r * 0.3, d.y - d.r * 0.35, d.r * 0.28, 0, 2 * Math.PI); x.fill(); }
    }
    x.globalAlpha = 1;
    bits.draw(x);
    jbRobot(x, S.rob.x, D.floor, D.rw, S.rob.sag);
    if (kit.first && !P.slid && S.ph !== 'end') {                                                        // "Slide", until the first slide
      const p = kit.rm ? 0 : Math.sin(tt / 260) * 4, y = D.floor - D.rh * 0.3;
      x.fillStyle = KC.yellow;
      for (const d of [-1, 1]) { const ax = S.rob.x + d * (D.rw * 0.5 + 14 + p); x.beginPath(); x.moveTo(ax + d * 14, y); x.lineTo(ax, y - 11); x.lineTo(ax, y + 11); x.closePath(); x.fill(); }
      LD.word(x, picWord('ui', 'slide'), S.rob.x + D.rw * 0.5 + 88 < W ? S.rob.x + D.rw * 0.5 + 60 : S.rob.x - D.rw * 0.5 - 60, y, 56, 17);
    }
    const a = S.al, kind = kit.n >= JB_RAINBOW ? 'boss' : 'wobbler', dance = kit.dancing() && !kit.rm;
    x.save();
    x.translate(a.x, a.y);
    const z = kit.rm ? 0 : a.sq * 0.22;
    x.scale(1 + z, 1 - z);
    LD.alien(x, kind, 0, 0, D.a, kit.rm ? 0 : tt, { dance });
    if (kit.n >= JB_HAT && kind !== 'boss') { const r = D.a / 2; x.fillStyle = KC.yellow; x.beginPath(); x.moveTo(-r * 0.32, -r * 0.8); x.lineTo(r * 0.32, -r * 0.8); x.lineTo(r * 0.05, -r * 1.5); x.closePath(); x.fill(); x.fillStyle = KC.pink; x.beginPath(); x.arc(r * 0.05, -r * 1.5, r * 0.12, 0, 2 * Math.PI); x.fill(); }
    x.restore();
    x.restore();
    for (const f of S.friends) {
      if (f.wait) { LD.alien(x, f.kind, f.x, f.y, f.s, kit.rm ? 0 : tt, { dance: !kit.rm }); continue; }
      const p = f.t / (f.kind === 'boss' ? JB_BYE : 1.7);
      LD.homeBubble(x, f.kind, [f.x, f.y], [D.W / 2 + (f.x - D.W / 2) * 0.4, -f.s], p, f.s, tt);
    }
    if (S.ring >= 0) gameRing(x, kit, S.ringAt[0], S.ringAt[1], S.ring, W, H);
    if (S.ph === 'end') for (let i = 0; i < 4; i++) {                                                    // the friends wave good-bye, or dance (1 round in 4)
      const s = Math.min(54, W * 0.13);
      LD.alien(x, GAME_FRIENDS[i % 3], W * (0.14 + 0.24 * i), D.y0 + s * 1.1, s, kit.rm ? 0 : tt, { dance, id: i });
    }
  }

  function key(k) {
    if (P.key(k)) return true;
    if (k === 'ArrowLeft' || k === 'ArrowRight') { S.rob.to = Math.max(D.rw / 2, Math.min(D.W - D.rw / 2, S.rob.to + (k === 'ArrowLeft' ? -1 : 1) * D.sw / 2)); P.slid = true; return true; }
    return false;
  }
  
  return { layout, step, draw, key, autoPick: i => fly(i, 'right') };
});
/* === 42-shuttle.js === */
/* ---------- Kids mini-game 2: Snack Shuttle (notes/games/SPEC-GAMES.md 11; Fast Lane's sister in Kids) ----------
   The snack shuttle flies up through space, and everybody it meets wants a ride.
   - Play first: SS_FLY seconds of flying. The finger steers. Aliens drift down in swimming rings, upside down or in tea cups; the
     shuttle picks up each one it touches, and they hang on behind it as a long tail that swings with every turn. Nothing can
     be bumped into: an alien that is not picked up waves and drifts on.
   - Then a stop: 2 or 3 doors slide in, each with its picture. The shuttle hovers until the child taps the picture of the word. The
     right door opens, the snack goes in and its alien hangs on too. A wrong one: a sleepy alien peeps out, yawns, and
     the shuttle drifts back; the word comes again and the right door glows.
   - Something funny in each flight, in a shuffled order (SS_EVENTS), the comet once a round: 'cloud' soft marshmallow clouds that
     boing the shuttle, 'hiccup' the shuttle has the hiccups and hops, 'party' a whole shower of riders, 'comet' a rainbow
     comet that takes the shuttle and its tail through a big loop, 'race' a tiny alien in a sock who overtakes and waves.
   - The last stop is Big Muncho's: all riders let go and dance in two rows.
   S.ph: 'go', 'fly', 'slide' (the doors come), 'ask', 'in' (into the door), 'open', 'bye', 'end'. */

const SS_FLY = 3.8, SS_SLIDE = 0.5, SS_IN = 0.45, SS_BYE = 3, SS_TAIL = 14, SS_LOOP = 1.7;
const SS_EVENTS = ['cloud', 'cloud', 'hiccup', 'hiccup', 'party', 'race'];

GAMES.push({
  id: 'ss', name: 'Snack Shuttle', screen: 'shuttle', count: 'riders', stickers: ['\ud83d\ude81', '\u26f5', '\ud83d\ude82', '\ud83d\udef6'],
  icon(x, s) {
    x.fillStyle = KC.floor; roundRectAt(x, 0, 0, s, s, s * 0.14); x.fill();
    for (let i = 0; i < 9; i++) { x.fillStyle = i % 3 ? KC.white : KC.yellow; x.fillRect(s * ((i * 0.37 + 0.08) % 0.9), s * ((i * 0.23 + 0.05) % 0.9), 2, 5); }
    ssRider(x, { kind: 'chonk', as: 'ring' }, s * 0.72, s * 0.84, s * 0.2, 0);
    ssRider(x, { kind: 'zoomer', as: 'cup' }, s * 0.55, s * 0.69, s * 0.18, 0);
    ssShip(x, s * 0.42, s * 0.36, s * 0.46, 0.18, 0, 0);
  },
});

/* the shuttle: a round friendly bus of space with a robot in its window; its engine blows soap bubbles */
function ssShip(x, cx, cy, s, lean, t, puff) {
  x.save(); x.translate(cx, cy); x.rotate(lean); x.lineJoin = 'round';
  for (let i = 0; i < 4; i++) {                             // the soap bubbles
    const p = (t * 1.4 + i / 4) % 1;
    x.strokeStyle = 'rgba(207,211,255,' + (0.8 * (1 - p)).toFixed(2) + ')'; x.lineWidth = 1.5;
    x.beginPath(); x.arc(Math.sin(i * 9) * s * 0.12, s * (0.5 + p * 0.32), s * (0.04 + 0.05 * p + 0.03 * puff), 0, 2 * Math.PI); x.stroke();
  }
  x.fillStyle = KC.pink;                                    // fins
  for (const d of [-1, 1]) { x.beginPath(); x.moveTo(d * s * 0.24, s * 0.06); x.quadraticCurveTo(d * s * 0.5, s * 0.2, d * s * 0.44, s * 0.44); x.lineTo(d * s * 0.2, s * 0.34); x.closePath(); x.fill(); }
  x.scale(1 + puff * 0.16, 1 - puff * 0.06);
  x.fillStyle = KC.white;                                   // the body
  x.beginPath(); x.moveTo(0, -s * 0.52); x.bezierCurveTo(s * 0.34, -s * 0.36, s * 0.34, s * 0.2, s * 0.22, s * 0.44); x.lineTo(-s * 0.22, s * 0.44); x.bezierCurveTo(-s * 0.34, s * 0.2, -s * 0.34, -s * 0.36, 0, -s * 0.52); x.fill();
  x.fillStyle = KC.yellow; x.beginPath(); x.moveTo(0, -s * 0.52); x.quadraticCurveTo(s * 0.17, -s * 0.43, s * 0.215, -s * 0.28); x.lineTo(-s * 0.215, -s * 0.28); x.quadraticCurveTo(-s * 0.17, -s * 0.43, 0, -s * 0.52); x.fill();
  x.fillStyle = KC.teal; roundRectAt(x, -s * 0.26, s * 0.24, s * 0.52, s * 0.09, s * 0.03); x.fill();
  x.fillStyle = KC.space; x.beginPath(); x.arc(0, -s * 0.04, s * 0.19, 0, 2 * Math.PI); x.fill();       // the window, the robot in it
  x.fillStyle = KC.teal; x.beginPath(); x.arc(0, s * 0.01, s * 0.14, 0, 2 * Math.PI); x.fill();
  for (const d of [-1, 1]) { x.fillStyle = KC.white; x.beginPath(); x.arc(d * s * 0.055, -s * 0.02, s * 0.045, 0, 2 * Math.PI); x.fill(); x.fillStyle = KC.space; x.beginPath(); x.arc(d * s * 0.055 + lean * s * 0.05, -s * 0.03, s * 0.022, 0, 2 * Math.PI); x.fill(); }
  x.restore();
}
/* a rider: an alien in a swimming ring, in a tea cup, or upside down */
function ssRider(x, r, cx, cy, s, t) {
  x.save(); x.translate(cx, cy);
  if (r.as === 'flip') x.rotate(Math.PI + Math.sin(t * 2 + (r.id || 0)) * 0.3);
  LD.alien(x, r.kind, 0, 0, s, t * 1000, { id: r.id || 0 });
  if (r.as === 'ring') {
    x.lineWidth = s * 0.2; x.strokeStyle = KC.pink; x.beginPath(); x.ellipse(0, s * 0.2, s * 0.52, s * 0.18, 0, 0, Math.PI); x.stroke();
    x.lineWidth = s * 0.2; x.strokeStyle = KC.white; x.setLineDash([s * 0.12, s * 0.3]); x.beginPath(); x.ellipse(0, s * 0.2, s * 0.52, s * 0.18, 0, 0, Math.PI); x.stroke();
  } else if (r.as === 'cup') {
    x.fillStyle = KC.yellow; x.beginPath(); x.moveTo(-s * 0.55, s * 0.08); x.lineTo(s * 0.55, s * 0.08); x.quadraticCurveTo(s * 0.45, s * 0.62, 0, s * 0.62); x.quadraticCurveTo(-s * 0.45, s * 0.62, -s * 0.55, s * 0.08); x.fill();
    x.strokeStyle = KC.yellow; x.lineWidth = s * 0.09; x.beginPath(); x.arc(s * 0.58, s * 0.26, s * 0.14, -1.4, 1.6); x.stroke();
  }
  x.restore();
}
function ssCloud(x, cx, cy, s, sq) {
  x.save(); x.translate(cx, cy); x.scale(1 + sq * 0.2, 1 - sq * 0.25); x.fillStyle = '#ffd6ec';
  for (const [a, b, r] of [[-0.34, 0.06, 0.24], [0, -0.1, 0.32], [0.34, 0.05, 0.25], [0, 0.14, 0.27]]) { x.beginPath(); x.arc(a * s, b * s, r * s, 0, 2 * Math.PI); x.fill(); }
  x.strokeStyle = KC.space; x.lineWidth = Math.max(1.5, s * 0.03);
  for (const d of [-1, 1]) { x.beginPath(); x.arc(d * s * 0.13, 0, s * 0.05, Math.PI, 2 * Math.PI); x.stroke(); }
  x.beginPath(); x.arc(0, s * 0.08, s * 0.07, 0, Math.PI); x.stroke(); x.restore();
}

SCREENS.shuttle = box => gameScreen(box, GAMES.find(g => g.id === 'ss'), kit => {
  const n = GAME_CALLS, ev = shuffle(SS_EVENTS.slice()); ev.splice(1 + Math.floor(Math.random() * 5), 0, 'comet');      // 7 events, one for each flight after the first
  const S = { ph: 'go', t: 0, ev: ['party'].concat(ev).slice(0, n), leg: 0, ship: { x: 0, y: 0, to: 0, lean: 0, puff: 0, vx: 0 }, tail: [], out: [], clouds: [], sky: 0, spawn: 0, next: 0, loop: -1, racer: null, slots: [], from: null, peep: null, ring: -1, boing: 0, ids: 0 };
  const D = { W: 0, H: 0 }, bits = gameBits(kit);
  const clampX = x => Math.max(D.s * 0.5, Math.min(D.W - D.s * 0.5, x));
  const P = gamePics(kit, { pick, asking: () => S.ph === 'ask', finger: x => { S.ship.to = clampX(x); } });

  function layout(W, H) {
    const f = D.W ? W / D.W : 0;
    D.W = W; D.H = H; D.p = gamePicSize(W, H); D.y0 = 10;
    D.top = D.y0 + D.p + 16;                                                 // under the doors
    D.s = Math.max(52, Math.min(150, W * 0.2, (H - D.top) * 0.5));
    D.y = D.top + D.s * 0.62 + (H - D.top) * 0.06;                           // where the shuttle hovers
    D.r = Math.max(22, Math.min(64, W * 0.095));                             // a rider
    S.ship.x = f ? S.ship.x * f : W / 2; S.ship.to = f ? S.ship.to * f : W / 2; S.ship.y = D.y;
    for (const a of S.tail.concat(S.out, S.clouds)) if (f) a.x *= f;
    place();
  }
  function place() { S.slots.forEach((c, i) => { if (P.btns[i]) P.place(i, 4 + (D.W - 8) / 3 * (c + 0.5), D.y0, D.p); }); }

  /* the word "Slide" beside the shuttle, until the child slides; the first riders keep off it */
  const label = () => { const d = D.s * 0.55 + 62; return [S.ship.x + d + 26 < D.W ? S.ship.x + d : S.ship.x - d, S.ship.y]; };
  const hinting = () => kit.first && !P.slid;
  function lane() {
    let x = 0;
    for (let k = 0; k < 12; k++) { x = D.r + Math.random() * (D.W - 2 * D.r); if (!hinting() || Math.abs(x - label()[0]) > D.r * 1.6 + 30) break; }
    return x;
  }

  /* ---- the riders ---- */
  function rider(x, y) { S.out.push({ id: ++S.ids, kind: GAME_FRIENDS[Math.floor(Math.random() * 3)], as: ['ring', 'cup', 'flip'][S.ids % 3], x, y, w: Math.random() * 6 }); }
  function hop(r, x, y) {                                    // he hangs on
    FX.play(S.tail.length % 5 === 4 ? 'giggle' : 'pop'); kit.count(1);
    bits.add(x, y, 7, D.W * 0.2);
    if (S.tail.length >= SS_TAIL) S.tail.pop();
    S.tail.push({ id: r.id, kind: r.kind, as: r.as === 'flip' ? 'ring' : r.as, x, y });
    S.wave = 1;
  }

  function fly() { S.ph = 'fly'; S.t = 0; S.leg = kit.qi + 1; S.e = S.ev[S.leg]; S.spawn = 0; S.hic = 0; S.clouds = [];
    if (S.e === 'comet') { S.loop = 0; S.ring = 0; FX.play('wave'); }
    if (S.e === 'race') { S.racer = { x: D.W * 0.15, t: 0 }; FX.play('place'); }
    if (S.e === 'cloud') for (let i = 0; i < 3; i++) S.clouds.push({ x: D.W * (0.2 + 0.3 * i), y: -D.H * (0.1 + 0.32 * i), sq: 0 });
  }
  function doors() { kit.ask(); S.ph = 'slide'; S.t = 0; S.slots = shuffle([0, 1, 2]).slice(0, kit.q.opts.length); P.fresh(D.p); place(); }
  function enter(i, res) { S.ph = 'in'; S.t = 0; S.go = { i, res, x: S.ship.x, y: S.ship.y }; P.hush(); FX.play('place'); }
  function pick(i) { if (S.ph !== 'ask') return; const r = kit.pick(i); if (r) enter(i, r); else P.early(i); }
  function there(g) {
    const x = P.x[g.i], y = P.top[g.i] + D.p / 2;
    S.back = { x: S.ship.x, y: S.ship.y, t: 0 };
    if (g.res === 'wrong') { P.wrong(g.i); S.peep = { x, y: P.top[g.i] + D.p + 4, t: 0 }; S.ph = 'ask'; S.t = 0; return; }
    P.right(g.i); S.ph = 'open'; S.t = 0;
    FX.play('giggle'); bits.add(x, y, 16, D.W * 0.3);
    if (kit.more()) hop({ id: ++S.ids, kind: GAME_FRIENDS[kit.qi % 3], as: 'cup' }, x, y);
    else S.boss = { x, y, t: -1 };
  }

  function step(dt) {
    S.t += dt;
    const h = S.ship, flying = S.ph === 'fly' || S.ph === 'go', v = D.H * (flying ? 0.42 : 0.1) * (S.loop >= 0 ? 1.7 : 1) * (kit.rm ? 0.6 : 1);
    S.sky += v * dt;
    /* the shuttle */
    if (S.ph === 'in') {
      const g = S.go, p = Math.min(1, S.t / SS_IN), e = p * p * (3 - 2 * p);
      h.x = g.x + (P.x[g.i] - g.x) * e; h.y = g.y + (P.top[g.i] + D.p + D.s * 0.36 - g.y) * e;      // to the door's sill, never over a picture
      if (p >= 1) there(g);
    } else if (S.loop >= 0) {                                 // the comet's loop
      S.loop += dt / SS_LOOP;
      const a = Math.min(1, S.loop) * 2 * Math.PI, R = kit.rm ? 0 : Math.min(D.W * 0.32, D.H * 0.2);
      h.x = D.W / 2 + Math.sin(a) * R; h.y = D.y + (1 - Math.cos(a)) * R * 0.9; h.lean = kit.rm ? 0 : a;
      if (S.loop >= 1) { S.loop = -1; h.to = h.x; h.lean = 0; h.y = D.y; }
    } else {
      const w = D.W * 2.2 * dt, dx = h.to - h.x, m = Math.abs(dx) <= w ? dx : Math.sign(dx) * w;
      h.x += m + S.boing * dt; h.x = clampX(h.x); S.boing *= 1 - Math.min(1, dt * 4);
      if (S.boing) h.to = clampX(h.to + S.boing * dt);
      h.y += (D.y - h.y) * Math.min(1, dt * 5);
      h.lean += (Math.max(-0.5, Math.min(0.5, m / Math.max(1e-3, dt) / D.W * 0.45)) - h.lean) * Math.min(1, dt * 10);
    }
    h.puff = Math.max(0, h.puff - dt * 2.5);
    /* the tail: each one follows the one before him */
    const k = S.tail.length, gap = Math.min(D.r * 0.8, (D.H - h.y - D.s * 0.5 - D.r * 0.6) / Math.max(1, k + 0.4));
    let px = h.x, py = h.y + D.s * 0.42;
    S.tail.forEach((r, i) => {
      const f = Math.min(1, dt * (kit.rm ? 16 : 11));
      r.x += (px - r.x) * f; r.y += (py + gap - r.y) * Math.min(1, dt * 14);
      px = r.x + (kit.rm ? 0 : Math.sin(S.sky / D.H * 9 - i * 0.6) * D.r * 0.09); py = r.y;
    });
    S.wave = Math.max(0, (S.wave || 0) - dt * 2);
    /* what comes along */
    if (S.ph === 'fly') {
      S.spawn -= dt;
      if (S.spawn <= 0 && S.t < SS_FLY - 1.2) { rider(lane(), -D.r); S.spawn = S.e === 'party' ? 0.24 : 0.62; }
      if (S.e === 'hiccup' && S.t > S.hic + 0.8) { S.hic = S.t; h.puff = 1; FX.play('tickle'); if (!kit.rm) h.y -= D.s * 0.22; bits.add(h.x, h.y + D.s * 0.5, 6, D.W * 0.15, KC.soft); }
    }
    for (const r of S.out) {
      r.y += v * dt * 1.15; r.x += kit.rm ? 0 : Math.sin(S.sky / D.H * 6 + r.w) * D.W * 0.05 * dt;
      if (Math.hypot(r.x - h.x, r.y - h.y) < D.s * 0.46 + D.r * 0.5) { r.on = true; hop(r, r.x, r.y); }
    }
    S.out = S.out.filter(r => !r.on && r.y < D.H + D.r * 2);
    for (const c of S.clouds) {
      c.y += v * dt; c.sq = Math.max(0, c.sq - dt * 3);
      if (!c.hit && Math.hypot(c.x - h.x, (c.y - h.y) * 1.2) < D.s * 0.8) { c.hit = true; c.sq = 1; h.puff = 0.7; S.boing = (h.x < c.x ? -1 : 1) * D.W * (kit.rm ? 0.2 : 0.9); FX.play('hum'); rider(Math.max(D.r, Math.min(D.W - D.r, c.x + (h.x < c.x ? 1 : -1) * D.s * 0.6)), c.y - D.s); }
    }
    S.clouds = S.clouds.filter(c => c.y < D.H + D.s);
    if (S.racer) { S.racer.t += dt; if (S.racer.t > 2.8) { hop({ id: ++S.ids, kind: 'zoomer', as: 'cup' }, S.racer.x, D.H * 0.3); S.racer = null; } }
    if (S.ring >= 0 && (S.ring += dt / 1.1) > 1) S.ring = -1;
    if (S.peep && (S.peep.t += dt) > 1.6) S.peep = null;
    if (S.boss) S.boss.t += dt;
    bits.step(dt);

    if (S.ph === 'go') { if (S.t > 0.5 && (!kit.talking() || S.t > 2.5)) fly(); }
    else if (S.ph === 'fly') { if (S.t >= SS_FLY && S.loop < 0) doors(); }
    else if (S.ph === 'slide') { if (S.t >= SS_SLIDE) S.ph = 'ask'; }
    else if (S.ph === 'open' && S.t > 1.1 && kit.settled()) {
      P.clear();
      if (kit.more()) fly(); else { S.ph = 'bye'; S.t = 0; kit.save(); kit.say('bye'); FX.play('boss'); S.out = []; S.row = S.tail.splice(0).map(r => Object.assign(r, { x0: r.x, y0: r.y })); }
    } else if (S.ph === 'bye' && S.t > SS_BYE) { S.ph = 'end'; kit.finish(); }
    const y = S.ph === 'slide' ? Math.max(0, 1 - S.t / SS_SLIDE) : 0;
    S.dy = kit.rm ? 0 : -y * (D.p + D.y0 + 12);
    P.view(dt, S.dy, kit.rm ? 1 - y : 1);
  }

  function draw(x, W, H, t) {
    const up = S.ph === 'slide' || S.ph === 'ask';
    gameUnder(x, up, D.top - 6, W, H);
    for (let i = 0; i < 3; i++) {                                 // far planets, then the stars, all falling slowly behind
      const R = W * (0.09 + 0.05 * i), y = ((i * 0.41 + 0.2) * (H + 4 * R) + S.sky * (0.12 + 0.05 * i)) % (H + 4 * R) - 2 * R;
      x.globalAlpha = 0.28; x.fillStyle = [KC.purple, KC.teal, KC.orange][i]; x.beginPath(); x.arc(W * [0.12, 0.9, 0.55][i], y, R, 0, 2 * Math.PI); x.fill();
      if (i === 1) { x.strokeStyle = KC.soft; x.lineWidth = R * 0.12; x.beginPath(); x.ellipse(W * 0.9, y, R * 1.6, R * 0.4, -0.3, 0, 2 * Math.PI); x.stroke(); }
    }
    const len = kit.rm || S.ph !== 'fly' ? 2 : S.loop >= 0 ? 22 : 9;
    for (let i = 0; i < 34; i++) { x.globalAlpha = 0.3 + 0.12 * (i % 4); x.fillStyle = i % 6 ? KC.white : KC.yellow; x.fillRect(((i * 0.618) % 1) * W, (((i * 0.377) % 1) * H + S.sky * (0.5 + 0.18 * (i % 4))) % H, 2, len); }
    x.globalAlpha = 1;
    x.restore();
    if (up || S.ph === 'in') S.slots.forEach((c, i) => {          // the doors: a lit frame with an awning's foot under each picture
      if (!P.btns[i]) return;
      const p = D.p, l = P.x[i] - p / 2, y = P.top[i] + S.dy;
      x.strokeStyle = RAINBOW[(kit.qi + c * 2) % 6]; x.lineWidth = 6; roundRectAt(x, l - 1, y - 1, p + 2, p + 2, p * 0.17); x.stroke();
      for (let j = 0; j < 5; j++) { x.fillStyle = (Math.floor(kit.rm ? 0 : t * 3) + j) % 2 ? KC.yellow : KC.white; x.beginPath(); x.arc(l + p * (0.1 + 0.2 * j), y + p + 2, 3.5, 0, 2 * Math.PI); x.fill(); }
    });
    P.light(x, t);
    gameUnder(x, up, D.top - 6, W, H);
    for (const c of S.clouds) ssCloud(x, c.x, c.y, D.s * 1.15, c.sq);
    for (const r of S.out) ssRider(x, r, r.x, r.y, D.r * 1.15, kit.rm ? 0 : t);
    const h = S.ship;
    if (S.loop >= 0 && !kit.rm) for (let i = 0; i < 6; i++) { x.strokeStyle = RAINBOW[i]; x.lineWidth = D.s * 0.07; x.beginPath(); const a = S.loop * 2 * Math.PI, R = Math.min(W * 0.32, H * 0.2); for (let j = 0; j <= 14; j++) { const b = Math.max(0, a - j * 0.14); x.lineTo(W / 2 + Math.sin(b) * (R + (i - 3) * D.s * 0.07), D.y + R * 0.9 - Math.cos(b) * (R + (i - 3) * D.s * 0.07) * 0.9); } x.stroke(); }
    if (S.tail.length) { x.strokeStyle = 'rgba(207,211,255,0.7)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(h.x, h.y + D.s * 0.4); for (const r of S.tail) x.lineTo(r.x, r.y); x.stroke(); }
    for (let i = S.tail.length - 1; i >= 0; i--) { const r = S.tail[i], jump = kit.rm ? 0 : Math.max(0, Math.sin(Math.min(1, (1 - (S.wave || 0)) * 2.4 - i * 0.12) * Math.PI)) * (S.wave > 0 ? 1 : 0) * D.r * 0.3; ssRider(x, r, r.x, r.y - jump, D.r, kit.rm ? 0 : t); }
    if (S.row) S.row.forEach((r, i) => {                          // the last stop: they let go and dance in two rows
      const m = Math.ceil(S.row.length / 2), j = i % m, c = i < m ? m : S.row.length - m, w = Math.min(W / (m + 0.4), D.r * 1.9), p = Math.min(1, Math.max(0, S.t * 1.6 - i * 0.12)), e = S.ph === 'end' ? 1 : p * (2 - p), tx = W / 2 + (j - (c - 1) / 2) * w, ty = H - D.r * (i < m ? 2.5 : 0.9);
      const y = r.y0 + (ty - r.y0) * e, hopY = kit.rm || e < 1 ? 0 : Math.abs(Math.sin(t * 6 + i)) * D.r * 0.5;
      ssRider(x, r, r.x0 + (tx - r.x0) * e, y - hopY, Math.min(D.r * 1.25, w * 0.9), kit.rm ? 0 : t);
    });
    if (S.racer) { const q = S.racer, y = H * (1.05 - q.t * 0.29), X = W * (0.14 + 0.06 * Math.sin(q.t * 5)); q.x = X; x.fillStyle = KC.orange; roundRectAt(x, X - D.r * 0.5, y, D.r, D.r * 1.3, D.r * 0.45); x.fill(); x.fillStyle = KC.yellow; x.fillRect(X - D.r * 0.5, y + D.r * 0.35, D.r, D.r * 0.18); LD.alien(x, 'zoomer', X, y, D.r * 0.9, kit.rm ? 0 : t * 1000, { dance: !kit.rm }); }
    x.restore();
    ssShip(x, h.x, h.y, D.s, h.lean, kit.rm ? 0 : t, h.puff);
    if (S.peep) { const q = S.peep, u = Math.min(1, q.t * 4, (1.6 - q.t) * 4); LD.alien(x, 'chonk', q.x, q.y + D.p * 0.3 * u, D.p * 0.34, 0, { sleepy: true }); }      // under his door's sill, off the picture
    if (S.boss && S.ph !== 'end') { const u = Math.min(1, Math.max(0, S.boss.t + 1)); LD.alien(x, 'boss', S.boss.x + (W / 2 - S.boss.x) * (S.ph === 'bye' ? Math.min(1, S.t) : 0), S.boss.y + (S.ph === 'bye' ? Math.min(1, S.t) * D.p * 0.1 : 0), D.p * 0.8 * u, kit.rm ? 0 : t * 1000, { dance: !kit.rm }); }
    gameUnder(x, up, D.top - 6, W, H);
    if (hinting() && (S.ph === 'fly' || S.ph === 'go')) {
      const p = kit.rm ? 0 : Math.sin(t * 4) * 4;
      x.fillStyle = KC.yellow;
      for (const d of [-1, 1]) { const ax = h.x + d * (D.s * 0.55 + 12 + p); x.beginPath(); x.moveTo(ax + d * 14, h.y); x.lineTo(ax, h.y - 11); x.lineTo(ax, h.y + 11); x.closePath(); x.fill(); }
      const [lx, ly] = label(); LD.word(x, picWord('ui', 'slide'), lx, ly, 56, 17);
    }
    bits.draw(x);
    gameRing(x, kit, h.x, h.y, S.ring, W, H);
    x.restore();
  }

  function key(k) {
    if (P.key(k)) return true;
    if (k === 'ArrowLeft' || k === 'ArrowRight') { S.ship.to = clampX(S.ship.to + (k === 'ArrowLeft' ? -1 : 1) * D.W / 6); P.slid = true; return true; }
    return false;
  }
  
  return { layout, step, draw, key, autoPick: i => enter(i, 'right') };
});
/* === 43-moon.js === */
/* ---------- Kids mini-game 3: Moon Bubbles (notes/games/SPEC-GAMES.md 12; Bubble Catch's sister in Kids) ----------
   The moon has a cold, and it sneezes soap bubbles.
   - Play first: "Aaah..." it swells up, and ACHOO: a cloud of bubbles. The child pops them, by tapping or by sweeping through
     them. A bubble that pops pops the ones next to it, so one tap can run through the whole sky. In some sits a tiny alien, who sails
     down on an umbrella and hops over the moon.
   - Then the pictures come up, each in a big bubble, and wait in a row. The child taps the picture of the word. The right one pops and
     its friend slides down onto THE TOWER: all friends of the round stand on each other's heads on top of the moon. The tower
     wobbles, and a sweep of the finger makes a wind that leans it. A wrong bubble only burps; the word comes again, the right one glows.
   - Each round has its own mix of moods for the moon (MB_MOODS): 'sneeze', 'hiccup' (small puffs), 'yawn' (few, very big, slow),
     and once 'giant': a bubble in a bubble in a bubble. Three taps, and it bursts into a storm.
   - At the end Big Muncho sails down onto the tower, and it topples into one giggling heap.
   S.ph: 'go', 'play', 'slide' (the pictures come up), 'ask', 'open', 'bye', 'end'. */

const MB_PLAY = 4.2, MB_GIANT = 6.5, MB_SLIDE = 0.7, MB_BYE = 3.4, MB_MAX = 46, MB_CHAIN = 0.07;
const MB_MOODS = ['sneeze', 'sneeze', 'sneeze', 'hiccup', 'hiccup', 'yawn'];

GAMES.push({
  id: 'mb', name: 'Moon Bubbles', screen: 'moon', count: 'pops', stickers: ['\ud83e\udd89', '\ud83e\udd94', '\ud83d\udc19', '\ud83e\udd80'],
  icon(x, s) {
    x.save(); x.fillStyle = KC.floor; roundRectAt(x, 0, 0, s, s, s * 0.14); x.fill(); x.clip();
    mbMoon(x, s * 0.5, s * 1.12, s * 0.56, 0, 1, 0);
    for (const [a, b, r, c] of [[0.24, 0.24, 0.14, 'wobbler'], [0.7, 0.2, 0.1, ''], [0.8, 0.44, 0.12, 'zoomer'], [0.46, 0.4, 0.08, ''], [0.14, 0.52, 0.07, '']]) { if (c) LD.alien(x, c, a * s, b * s, r * s * 1.1, 0, {}); mbBubble(x, a * s, b * s, r * s, 0); }
    x.restore();
  },
});

function mbBubble(x, cx, cy, r, hue) {                   // a soap bubble: thin, shining, see-through
  x.save();
  x.fillStyle = 'rgba(159,216,255,0.13)'; x.beginPath(); x.arc(cx, cy, r, 0, 2 * Math.PI); x.fill();
  x.lineWidth = Math.max(1.5, r * 0.08); x.strokeStyle = 'rgba(255,255,255,0.75)'; x.stroke();
  x.strokeStyle = RAINBOW[hue % 6]; x.globalAlpha = 0.7; x.beginPath(); x.arc(cx, cy, r * 0.86, 0.3, 1.9); x.stroke();
  x.globalAlpha = 0.9; x.strokeStyle = KC.white; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, r * 0.72, 3.6, 4.4); x.stroke();
  x.restore();
}
/* the moon: swell 0-1 (it breathes in), open 0-1 its mouth, shut 0-1 its eyes */
function mbMoon(x, cx, cy, R, swell, open, shut) {
  const r = R * (1 + swell * 0.07), top = cy - r;
  x.fillStyle = '#e9e4c9'; x.beginPath(); x.arc(cx, cy, r, 0, 2 * Math.PI); x.fill();
  x.fillStyle = 'rgba(160,150,120,0.35)';
  for (const [a, b, c] of [[-0.62, 0.42, 0.1], [0.6, 0.36, 0.13], [-0.36, 0.2, 0.05], [0.33, 0.14, 0.06]]) { x.beginPath(); x.ellipse(cx + a * r, top + b * r, c * r, c * r * 0.6, 0, 0, 2 * Math.PI); x.fill(); }
  const e = r * 0.085, y = top + r * 0.2;
  for (const d of [-1, 1]) {
    if (shut > 0.5) { x.strokeStyle = KC.space; x.lineWidth = Math.max(2, e * 0.35); x.lineCap = 'round'; x.beginPath(); x.moveTo(cx + d * r * 0.2, y - e * 0.5); x.lineTo(cx + d * r * 0.11, y); x.lineTo(cx + d * r * 0.2, y + e * 0.5); x.stroke(); } else {
      x.fillStyle = KC.white; x.beginPath(); x.arc(cx + d * r * 0.15, y, e, 0, 2 * Math.PI); x.fill(); x.fillStyle = KC.space; x.beginPath(); x.arc(cx + d * r * 0.15, y - e * 0.3, e * 0.5, 0, 2 * Math.PI); x.fill();
    }
  }
  x.fillStyle = KC.pink; x.globalAlpha = 0.8; x.beginPath(); x.arc(cx, y + r * 0.07, r * 0.055, 0, 2 * Math.PI); x.fill(); x.globalAlpha = 1;      // a red nose: it has a cold
  x.fillStyle = '#6b4a63'; x.beginPath(); x.ellipse(cx, y + r * 0.19, r * (0.05 + 0.05 * open), r * (0.015 + 0.075 * open), 0, 0, 2 * Math.PI); x.fill();
}
function mbUmbrella(x, cx, cy, s, col) {
  x.strokeStyle = KC.soft; x.lineWidth = Math.max(1.5, s * 0.06); x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx, cy - s * 0.95); x.stroke();
  x.fillStyle = col; x.beginPath(); x.arc(cx, cy - s * 0.75, s * 0.62, Math.PI, 2 * Math.PI); x.fill();
  x.fillStyle = KC.white; x.globalAlpha = 0.5; x.beginPath(); x.moveTo(cx, cy - s * 1.37); x.quadraticCurveTo(cx + s * 0.22, cy - s * 1.1, cx + s * 0.2, cy - s * 0.75); x.lineTo(cx - s * 0.2, cy - s * 0.75); x.quadraticCurveTo(cx - s * 0.22, cy - s * 1.1, cx, cy - s * 1.37); x.fill(); x.globalAlpha = 1;
}

SCREENS.moon = box => gameScreen(box, GAMES.find(g => g.id === 'mb'), kit => {
  const moods = shuffle(MB_MOODS.slice()); moods.splice(1 + Math.floor(Math.random() * 5), 0, 'giant');
  const S = { ph: 'go', t: 0, moods: ['sneeze'].concat(moods).slice(0, GAME_CALLS), bubs: [], falls: [], tower: [], lean: 0, lv: 0, wind: 0, swell: 0, open: 0, shut: 0, shake: 0, giant: null, puffs: [], ring: -1, ringAt: [0, 0], chain: 0, chainT: 0, ids: 0, slots: [], jig: [0, 0, 0], popAt: 0, lastX: {}, popped: false };
  const D = { W: 0, H: 0 }, bits = gameBits(kit);
  const P = gamePics(kit, { pick, asking: () => S.ph === 'ask', finger, each: true });

  function layout(W, H) {
    const f = D.W ? W / D.W : 0, g = D.H ? H / D.H : 0;
    D.W = W; D.H = H; D.p = gamePicSize(W, H); D.y0 = 12;
    D.top = D.y0 + D.p + 14;
    D.mh = Math.max(46, Math.min(W * 0.36, (H - D.top) * 0.4)); D.R = Math.max(W * 0.46, D.mh * 1.6);
    D.my = H - D.mh;                                              // the top of the moon
    D.f = Math.max(10, Math.min(84, W * 0.14, (D.my - D.top - 8) / (GAME_CALLS * 0.66 + 0.6)));      // a friend of the tower: 8 of them fit under the pictures
    D.r = Math.max(17, Math.min(46, W * 0.062));
    if (f) for (const b of S.bubs.concat(S.falls)) { b.x *= f; b.y *= g; }
    place();
  }
  function place() { S.slots.forEach((c, i) => { if (P.btns[i]) P.place(i, 4 + (D.W - 8) / 3 * (c + 0.5), D.y0, D.p); }); }
  const ground = x => { const d = x - D.W / 2, r = D.R; return Math.abs(d) < r ? D.my + r - Math.sqrt(r * r - d * d) : D.H; };

  /* ---- bubbles ---- */
  function blow(n, big) {
    for (let i = 0; i < n && S.bubs.length < MB_MAX; i++) {
      const r = D.r * (big ? 1.7 + Math.random() * 0.6 : 0.8 + Math.random() * 0.7), a = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;
      S.bubs.push({ id: ++S.ids, x: D.W / 2 + (Math.random() - 0.5) * D.W * 0.12, y: D.my + D.mh * 0.3, vx: Math.cos(a) * D.W * (0.5 + Math.random() * 0.7), vy: Math.sin(a) * D.H * (0.5 + Math.random() * 0.6), r, up: D.H * (big ? 0.035 : 0.06 + Math.random() * 0.05), w: Math.random() * 6, hue: S.ids, who: Math.random() < (big ? 0.7 : 0.34) ? GAME_FRIENDS[S.ids % 3] : '', d: -1 });
    }
    S.puffs.push({ t: 0 });
  }
  function achoo(n, big, fx) { S.swell = 0; S.open = 1; S.shut = 1; S.shake = kit.rm ? 0 : 0.4; S.lv += kit.rm ? 0 : (Math.random() < 0.5 ? -1 : 1) * 1.6; blow(kit.rm ? Math.ceil(n * 0.6) : n, big); FX.play(fx); }
  function pop(b) {
    if (b.gone) return;
    b.gone = true; S.popped = true;
    kit.count(1);
    if (S.popAt <= 0) { FX.play(b.who ? 'tickle' : 'pop'); S.popAt = 0.05; }
    bits.add(b.x, b.y, 5, b.r * 5, KC.soft);
    if (b.who && S.falls.length < 12) S.falls.push({ kind: b.who, x: b.x, y: b.y, t: 0, id: b.id, s: b.r * 1.15 });
    S.chain = S.chainT > 0 ? S.chain + 1 : 1; S.chainT = 0.3;
    if (S.chain === 6) { S.ring = 0; S.ringAt = [b.x, b.y]; FX.play('up'); }          // a long chain: a ring over the sky
    for (const c of S.bubs) if (!c.gone && c.d < 0 && Math.hypot(c.x - b.x, c.y - b.y) < (c.r + b.r) * 1.25) c.d = MB_CHAIN;
  }
  function finger(x, y, first, id) {
    if (!first && S.lastX[id] !== undefined) S.wind = Math.max(-1, Math.min(1, S.wind + (x - S.lastX[id]) / D.W * 2));
    if (id !== undefined) S.lastX[id] = x;
    const g = S.giant;
    if (g && first && Math.hypot(g.x - x, g.y - y) < Math.max(26, g.r * 1.1)) { poke(); return; }
    let best = null, bd = 1e9;
    for (const b of S.bubs) { const d = Math.hypot(b.x - x, b.y - y) - b.r; if (!b.gone && d < bd) { bd = d; best = b; } }
    if (best && bd < (first ? 20 : 10)) pop(best);
  }
  function poke() {                                               // the bubble in the bubble in the bubble
    const g = S.giant;
    g.n--; S.popped = true; g.r *= 0.72; g.sq = 1; kit.count(1); FX.play(g.n ? 'place' : 'wave'); bits.add(g.x, g.y, 12, D.W * 0.3);
    if (g.n) return;
    S.giant = null; S.ring = 0; S.ringAt = [g.x, g.y];
    for (let i = 0; i < (kit.rm ? 8 : 18) && S.bubs.length < MB_MAX; i++) { const a = 6.283 * i / 18; S.bubs.push({ id: ++S.ids, x: g.x, y: g.y, vx: Math.cos(a) * D.W * 0.7, vy: Math.sin(a) * D.H * 0.4, r: D.r * (0.7 + 0.5 * (i % 3) / 2), up: D.H * 0.05, w: i, hue: i, who: i % 3 ? '' : GAME_FRIENDS[i % 9 / 3], d: -1 }); }
  }

  /* ---- the pictures ---- */
  function play() { S.ph = 'play'; S.t = 0; S.mood = S.moods[kit.qi + 1]; S.done = 0; }
  function rise() {
    kit.ask(); S.ph = 'slide'; S.t = 0; S.giant = null; S.open = 1; S.shut = 1; FX.play('hum');
    for (const b of S.bubs) if (b.y < D.top + b.r + D.H * 0.06) b.d = Math.random() * 0.2;          // the sky makes room
    S.slots = shuffle([0, 1, 2]).slice(0, kit.q.opts.length); S.jig = [0, 0, 0];
    P.fresh(D.p); place();
  }
  function pick(i) { if (S.ph !== 'ask') return; const r = kit.pick(i); if (r === 'right') opened(i); else if (r) burp(i); else P.early(i); }
  function burp(i) { P.wrong(i); P.hush(); S.jig[i] = 1; S.burp = { x: P.x[i], y: P.top[i] + D.p, t: 0 }; S.t = 0; }
  function opened(i) {
    const x = P.x[i], y = P.top[i] + D.p / 2;
    P.hush(); P.right(i); S.ph = 'open'; S.t = 0;
    FX.play('giggle'); bits.add(x, y, 18, D.W * 0.3);
    S.tower.push({ kind: GAME_FRIENDS[kit.qi % 3], id: kit.qi, t: 0, x0: x, y0: y });
    S.ring = kit.qi === GAME_CALLS - 1 ? 0 : S.ring; S.ringAt = [x, y];
  }
  /* where friend i of the tower stands now */
  function stand(i) {
    const h = i * D.f * 0.66, k = S.lean * (h / (D.f * 5)) * (0.5 + h / (D.f * 5));
    return [D.W / 2 + k * D.f, D.my - D.f * 0.42 - h + Math.abs(k) * D.f * 0.1];
  }

  function step(dt) {
    S.t += dt; S.popAt -= dt; S.chainT -= dt;
    for (const k of ['shake', 'open']) S[k] = Math.max(0, S[k] - dt * 1.4);
    if (S.shut > 0) S.shut = Math.max(0, S.shut - dt * 1.6);
    /* the moon's moods */
    if (S.ph === 'play') {
      const m = S.mood;
      if (m === 'hiccup') { if (S.t > 0.4 + S.done * 0.62 && S.done < 5) { S.done++; achoo(4, false, 'tickle'); } } else if (!S.done) {
        S.swell = Math.min(1, S.t / 0.8); S.shut = S.t > 0.35 ? 1 : 0; S.open = 0.4 * S.swell;
        if (S.t > 0.9) { S.done = 1; if (m === 'giant') { S.giant = { x: D.W / 2, y: D.my, r: Math.min(D.W * 0.24, (D.my - D.top) * 0.42), n: 3, sq: 0, t: 0 }; achoo(3, false, 'boss'); } else achoo(m === 'yawn' ? 7 : 16, m === 'yawn', m === 'yawn' ? 'hum' : 'wave'); }
      }
    }
    /* small ones keep coming while he waits for the pick */
    if (S.ph === 'ask' && S.bubs.length < 5 && Math.random() < dt * 0.9) blow(1, false);
    if (S.giant) { const g = S.giant; g.t += dt; g.sq = Math.max(0, g.sq - dt * 3); g.y += ((D.top + D.my) / 2 - g.y) * Math.min(1, dt * 1.6); if (g.t > MB_GIANT - 1.8) while (S.giant) poke(); }
    const roof = S.ph === 'play' || S.ph === 'go' ? 0 : D.top;                      // never over a picture
    for (const b of S.bubs) {
      if (b.d >= 0 && (b.d -= dt) <= 0) { pop(b); continue; }
      const f = Math.max(0, 1 - dt * 2.2);
      b.vx *= f; b.vy = b.vy * f - b.up * (1 - f);
      b.x += (b.vx + (kit.rm ? 0 : Math.sin(S.t * 1.7 + b.w) * D.W * 0.03) + S.wind * D.W * 0.25) * dt; b.y += b.vy * dt;
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx); } else if (b.x > D.W - b.r) { b.x = D.W - b.r; b.vx = -Math.abs(b.vx); }
      if (b.y < roof + b.r) { if (roof || b.y < -b.r) { b.gone = true; bits.add(b.x, b.y, 4, b.r * 3, KC.soft); } }      // it bursts by itself: no count, nothing lost
    }
    S.bubs = S.bubs.filter(b => !b.gone);
    for (const f of S.falls) {                                                          // tiny aliens on umbrellas, then hopping over the moon
      f.t += dt;
      if (!f.on) { f.y += D.H * 0.2 * dt; f.x += Math.sin(f.t * 2.4 + f.id) * D.W * 0.06 * dt; f.x = Math.max(f.s, Math.min(D.W - f.s, f.x)); if (f.y > ground(f.x) - f.s * 0.45) { f.on = 0.001; f.dir = f.x < D.W / 2 ? -1 : 1; } } else { f.on += dt; f.x += f.dir * D.W * 0.13 * dt; }
    }
    S.falls = S.falls.filter(f => f.x > -f.s && f.x < D.W + f.s && !(f.on > 5));
    /* the tower: a soft spring, pushed by the wind */
    S.wind *= Math.max(0, 1 - dt * 1.8);
    S.lv += (-S.lean * 26 - S.lv * 1.7 + S.wind * 60) * dt; S.lean += S.lv * dt;
    S.lean = Math.max(-2.2, Math.min(2.2, S.lean)); if (kit.rm) S.lean *= 0.9;
    for (const f of S.tower) f.t += dt;
    for (const p of S.puffs) p.t += dt; S.puffs = S.puffs.filter(p => p.t < 0.6);
    if (S.burp && (S.burp.t += dt) > 1.2) S.burp = null;
    if (S.ring >= 0 && (S.ring += dt / 0.9) > 1) S.ring = -1;
    bits.step(dt);

    if (S.ph === 'go') { if (S.t > 0.5 && (!kit.talking() || S.t > 2.5)) play(); }
    else if (S.ph === 'play') { if (S.t > (S.mood === 'giant' ? MB_GIANT : MB_PLAY)) rise(); }
    else if (S.ph === 'slide') { if (S.t >= MB_SLIDE) S.ph = 'ask'; }
    else if (S.ph === 'open' && S.t > 1.1 && kit.settled()) {
      P.clear();
      if (kit.more()) play(); else { S.ph = 'bye'; S.t = 0; kit.save(); kit.say('bye'); FX.play('boss'); }
    } else if (S.ph === 'bye') {
      if (S.t > 1.3 && !S.heap) { S.heap = S.tower.map((f, i) => { const [x, y] = stand(i); return { f, x, y, vx: ((i % 2 ? 1 : -1) * (0.25 + 0.09 * i)) * D.W, vy: -D.H * 0.3, a: 0 }; }); FX.play('party'); achoo(12, false, 'giggle'); }
      if (S.t > MB_BYE) { S.ph = 'end'; kit.finish(); }
    }
    if (S.heap) for (const h of S.heap) {
      const s = D.f * 0.45; h.vy += D.H * 0.9 * dt; h.x += h.vx * dt; h.y += h.vy * dt;
      if (!kit.rm) h.a += h.vx / D.W * 14 * dt;
      if (h.x < s) { h.x = s; h.vx = Math.abs(h.vx); } else if (h.x > D.W - s) { h.x = D.W - s; h.vx = -Math.abs(h.vx); }
      const g = ground(h.x) - s; if (h.y > g) { h.y = g; h.vy = -Math.abs(h.vy) * 0.5; h.vx *= 0.82; if (h.vy > -D.H * 0.05) { h.vy = 0; h.a *= 0.9; } }
    }
    const u = S.ph === 'slide' ? Math.max(0, 1 - S.t / MB_SLIDE) : 0;
    S.dy = kit.rm ? 0 : u * u * D.H * 0.5;
    P.btns.forEach((b, i) => { S.jig[i] = Math.max(0, S.jig[i] - dt * 1.2); P.dy[i] = kit.rm ? 0 : Math.sin(S.t * 1.6 + i * 2) * 3; });
    P.view(dt, S.dy, S.ph === 'slide' ? 1 - u : 1);
  }

  function draw(x, W, H, t) {
    const T = kit.rm ? 0 : t, up = S.ph === 'slide' || S.ph === 'ask';
    gameUnder(x, up, D.top - 4, W, H);
    for (let i = 0; i < 24; i++) { x.globalAlpha = 0.35 + 0.25 * Math.sin(T * 1.4 + i * 2); x.fillStyle = i % 5 ? KC.white : KC.yellow; x.beginPath(); x.arc(((i * 0.618) % 1) * W, (P.btns.length ? D.top : 0) + ((i * 0.377 + 0.05) % 1) * (D.my - D.top), i % 4 ? 1 : 1.8, 0, 2 * Math.PI); x.fill(); }
    x.globalAlpha = 1;
    const sh = S.shake > 0 ? Math.sin(t * 70) * S.shake * 8 : 0;
    mbMoon(x, W / 2 + sh, D.my + D.R, D.R, S.swell, S.open, S.shut);
    for (const p of S.puffs) { x.strokeStyle = 'rgba(255,255,255,' + (0.6 - p.t).toFixed(2) + ')'; x.lineWidth = 3; x.beginPath(); x.arc(W / 2, D.my + D.R * 0.36, D.R * (0.1 + p.t), Math.PI * 1.1, Math.PI * 1.9); x.stroke(); }
    for (const f of S.falls) { const hop = f.on && !kit.rm ? Math.abs(Math.sin(f.on * 5)) * f.s * 0.5 : 0, y = f.on ? ground(f.x) - f.s * 0.45 - hop : f.y; if (!f.on) mbUmbrella(x, f.x, y - f.s * 0.2, f.s, RAINBOW[f.id % 6]); LD.alien(x, f.kind, f.x, y, f.s, T * 1000, { id: f.id }); }
    /* the tower, or its heap */
    if (S.heap) for (const h of S.heap) { x.save(); x.translate(h.x, h.y); x.rotate(h.a); LD.alien(x, h.f.kind, 0, 0, D.f, T * 1000, { id: h.f.id, dance: S.ph === 'end' && !kit.rm }); x.restore(); }
    else S.tower.forEach((f, i) => {
      const [sx, sy] = stand(i), p = Math.min(1, f.t / 0.9), e = kit.rm ? 1 : p * p * (3 - 2 * p), X = f.x0 + (sx - f.x0) * e, Y = f.y0 + (sy - f.y0) * e;
      if (p < 1) mbUmbrella(x, X, Y - D.f * 0.2, D.f, RAINBOW[i % 6]);
      LD.alien(x, f.kind, X, Y, D.f * (1 + 0.5 * (1 - e)), T * 1000, { id: f.id });
    });
    if (S.ph === 'bye' || S.ph === 'end') {                                               // Big Muncho comes down on an umbrella, and everything tumbles
      const s = Math.min(D.p * 0.8, W * 0.26), y1 = S.heap ? D.my - s * 0.45 : stand(S.tower.length)[1], u = S.ph === 'end' ? 1 : S.heap ? Math.min(1, (S.t - 1.3) * 2.2) : 0, y0 = stand(S.tower.length)[1] - s * 0.3;
      const y = S.heap ? y0 + (y1 - y0) * u * u : -s + (y0 + s) * Math.min(1, S.t / 1.3);
      if (!S.heap) mbUmbrella(x, W / 2, y - s * 0.2, s, KC.pink);
      LD.alien(x, 'boss', W / 2, y, s, T * 1000, { dance: S.heap && u >= 1 && !kit.rm });
    }
    for (const b of S.bubs) { if (b.who) LD.alien(x, b.who, b.x, b.y, b.r * 1.15, T * 1000, { id: b.id }); mbBubble(x, b.x, b.y, b.r, b.hue); }
    if (S.giant) { const g = S.giant, r = g.r * (1 + g.sq * 0.12 * Math.sin(t * 30) + (kit.rm ? 0 : 0.03 * Math.sin(t * 3))); LD.alien(x, 'chonk', g.x, g.y, r * 0.7, T * 1000, { dance: !kit.rm }); for (let i = 0; i < g.n; i++) mbBubble(x, g.x, g.y, r * (1 - i * 0.2), i); LD.word(x, picWord('ui', 'pop'), g.x, g.y + r + 14, 80, 20); }
    x.restore();
    if (up) P.btns.forEach((b, i) => {                    // each picture in its bubble
      const p = D.p, j = kit.rm ? 0 : Math.sin(t * 26) * S.jig[i] * 5, l = P.x[i] - p / 2 + j, y = P.top[i] + P.dy[i] + S.dy;
      x.globalAlpha = S.ph === 'slide' ? Math.min(1, S.t / MB_SLIDE) : 1;
      x.strokeStyle = 'rgba(255,255,255,0.85)'; x.lineWidth = 4; roundRectAt(x, l - 1, y - 1, p + 2, p + 2, p * 0.17); x.stroke();
      x.strokeStyle = RAINBOW[(i * 2 + kit.qi) % 6]; x.lineWidth = 3; roundRectAt(x, l - 4, y - 4, p + 8, p + 8, p * 0.2); x.stroke();
      x.fillStyle = 'rgba(159,216,255,0.9)'; for (const [a, r] of [[0.06, 0.05], [0.17, 0.03]]) { x.beginPath(); x.arc(l + p * a, y + p + 3 + p * r, p * r, 0, 2 * Math.PI); x.fill(); }      // little ones hang on it
      x.globalAlpha = 1;
    });
    P.light(x, t);
    gameUnder(x, up, D.top - 4, W, H);
    if (S.burp) { const q = S.burp; x.globalAlpha = Math.max(0, 1 - q.t / 1.2); x.fillStyle = KC.green; for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(q.x + (i - 2) * D.p * 0.13 * (1 + q.t), q.y + 12 + q.t * 26 + Math.abs(i - 2) * -4, D.p * 0.07 * (1 + q.t), 0, 2 * Math.PI); x.fill(); } x.globalAlpha = 1; }
    if (kit.first && !S.popped && S.ph === 'play' && S.bubs.length) { const b = S.bubs[0]; LD.word(x, picWord('ui', 'pop'), Math.max(30, Math.min(W - 30, b.x)), b.y + b.r + 12, 60, 20); }
    bits.draw(x);
    gameRing(x, kit, S.ringAt[0], S.ringAt[1], S.ring, W, H);
    x.restore();
  }
  function key(k) {
    if (P.key(k)) return true;
    if (k === 'ArrowLeft' || k === 'ArrowRight') { S.wind = k === 'ArrowLeft' ? -0.8 : 0.8; return true; }
    if (k === 'ArrowUp') { if (S.giant) poke(); else if (S.bubs[0]) pop(S.bubs[0]); return true; }
    return false;
  }
  
  return { layout, step, draw, key, autoPick: i => opened(i) };
});
/* === 44-dress.js === */
/* ---------- Kids: the Dress-up game (the owner's 41 pictures; kids/art/README.md) ----------
   A party is coming. The child hears a Hebrew word and gives the girl that thing: she puts it on at once. After eight things
   she dances on her stage. Two screens:
     go('closet')  the closet, from the Star Map's own button: the girl, and everything she has, to put on and take off freely.
                   Each tap says the Hebrew word and shows it. "Party" starts a round
     go('dress')   a round: gameScreen (40-games.js) with this file's words, pictures and toy
   It needs no planet and no met word (g.free): its words are its own (KW.dress, from kid-words.json), so nothing here meets or
   grades a kid word. What a round writes is only g.dr = [rounds, best stars], like the other games. What is in the closet
   follows from the rounds: DR_FIRST at the start, and with each round played the things of that round's party (DR_PARTY, in
   turn). So nothing new is saved, and nothing is ever taken away.
   What she wears (DR.look) is kept on this device for each player (api.prefs().look, drKeep): who comes back finds her as she was. A party that
   is left before its end gives her back the look from before it. She is never undressed: a new dress takes the place of the old one.
   A thing goes on her with a tap, or pulled onto her with the finger.

   The pictures: one file, kids/dress.webp, asked for when the closet opens (drLoad) and let go at unmount (drFree); its table
   is KW.art: {v, px, t: {name: [x, y, w, h, X, Y]}}. The girls' layers know their own place (X, Y). Units: her hip is 0, up is +,
   her shoes stand near -1.05, the top of her hair is about 1.4. White clothes take any colour (drPiece multiplies them). */

const DR_COL = { pink: '#ff8fc4', red: '#f0474d', blue: '#5b9df5', yellow: '#ffd93b', green: '#5fcf74', purple: '#a678f0', orange: '#ff9a3c', white: '', black: '#3b3945' };
/* a thing: [its word (KW.dress), its place on her ('': it does something and is put away), the row it is asked in ('do': a tool, seen at work)] */
const DR_THINGS = {
  gown: ['dress', 'dress', 'dress'], tutu: ['dress', 'dress', 'dress'], bowdress: ['dress', 'dress', 'dress'], mermaid: ['dress', 'dress', 'dress'], cape: ['dress', 'dress', 'dress'],
  rainbow: ['rainbow', 'dress', 'dress'], overalls: ['overalls', 'dress', 'dress'], pajamas: ['pajamas', 'dress', 'dress'],
  ballet: ['shoes', 'shoes', 'shoes'], glitter: ['shoes', 'shoes', 'shoes'], sneakers: ['sneakers', 'shoes', 'shoes'], boots: ['boots', 'shoes', 'shoes'], slippers: ['slippers', 'shoes', 'shoes'], skates: ['skates', 'shoes', 'shoes'],
  crown: ['crown', 'head', 'head'], tiara: ['crown', 'head', 'head'], flowers: ['flowers', 'head', 'head'], ears: ['ears', 'head', 'head'], bow: ['ribbon', 'head', 'head'], partyhat: ['hat', 'head', 'head'],
  heartglasses: ['glasses', 'face', 'more'], starglasses: ['glasses', 'face', 'more'], roundglasses: ['glasses', 'face', 'more'], mask: ['mask', 'face', 'more'],
  necklace: ['necklace', 'neck', 'more'], bag: ['bag', 'bag', 'more'], wand: ['wand', 'wand', 'more'], wings: ['wings', 'wings', 'more'],
  clipbow: ['ribbon', 'clip', 'clip'], clipflower: ['flower', 'clip', 'clip'], clipstar: ['star', 'clip', 'clip'], clipbutterfly: ['butterfly', 'clip', 'clip'],
  ringheart: ['heart', 'ring', 'ring'], ringstar: ['star', 'ring', 'ring'], ringflower: ['flower', 'ring', 'ring'], ringblue: ['ring', 'ring', 'more'],
  comb: ['comb', '', 'do'], brush: ['brush', '', 'do'], dryer: ['dryer', '', 'do'], polish: ['polish', 'nails', 'do'], polishrainbow: ['polish', 'nails', 'do'],
};
for (const c of Object.keys(DR_COL)) DR_THINGS['c:' + c] = [c, 'tint', 'tint'];
/* never beside each other in a question: one word fits both, or the two look alike */
const DR_NOT = new Set([['dress', 'rainbow'], ['shoes', 'sneakers'], ['shoes', 'slippers'], ['sneakers', 'slippers'], ['star', 'wand'], ['heart', 'necklace'], ['red', 'pink'], ['red', 'orange'],
  ['orange', 'yellow'], ['blue', 'purple'], ['pink', 'purple'], ['black', 'blue'], ['black', 'purple']].map(p => pairKey(p[0], p[1])));
/* the parties, in turn; each is eight things, the first ones first. After the eighth party every round is a surprise (drSurprise) */
const DR_PARTY = [
  ['Princess Ball', ['comb', 'gown', 'c:pink', 'glitter', 'crown', 'necklace', 'ringheart', 'wand']],
  ['Birthday Party', ['brush', 'bowdress', 'c:yellow', 'ballet', 'partyhat', 'clipflower', 'heartglasses', 'bag']],
  ['Pajama Party', ['dryer', 'pajamas', 'c:blue', 'slippers', 'ears', 'clipstar', 'polish', 'roundglasses']],
  ['Butterfly Party', ['brush', 'tutu', 'c:purple', 'ballet', 'wings', 'flowers', 'clipbutterfly', 'wand']],
  ['Skate Party', ['comb', 'rainbow', 'c:black', 'skates', 'bow', 'polishrainbow', 'starglasses', 'ringflower']],
  ['Hero Party', ['dryer', 'cape', 'c:red', 'boots', 'mask', 'ringstar', 'clipbow', 'bag']],
  ['Garden Party', ['comb', 'overalls', 'c:green', 'sneakers', 'flowers', 'clipbutterfly', 'roundglasses', 'bag']],
  ['Sea Party', ['brush', 'mermaid', 'c:orange', 'polish', 'tiara', 'clipstar', 'necklace', 'ringblue']],
];
const DR_FIRST = ['pajamas', 'bowdress', 'ballet', 'boots', 'bow', 'clipflower', 'roundglasses', 'bag', 'comb'];
const DR_WHITE = '#d6ceff';                            // how a white dress looks on its white tile
const DR_TABS = [['clothes', '\ud83d\udc57', ['dress']], ['colors', '\ud83c\udfa8', ['tint']], ['shoes', '\ud83d\udc5f', ['shoes']], ['hats', '\ud83d\udc52', ['head', 'clip']], ['more', '\ud83d\udc5c', ['face', 'neck', 'bag', 'wand', 'wings', 'ring', '', 'nails']]];
const DR_GIRLS = [['maya', 'Maya'], ['noa', 'Noa'], ['lia', 'Lia']];
const DR_LATE = 25000, DR_FLY = 0.55, DR_SHOW = 4.4, DR_DO = 1.5, DR_KEEP = 6, DR_NEWS = 9;

const DR = { art: null, p: null, im: null, mid: -1, look: null, back: null, party: null, said: false, seen: null, tab: 0 };        // seen: what the closet held when it was last open
const drWords = () => DR.words || (DR.words = new Map(KW.dress.map(w => [w.id, w])));
/* the word of a thing, as a kid word looks: {id, he, tr, en} */
const drWord = id => { const t = DR_THINGS[id]; return (t && drWords().get(t[0])) || null; };
const drRounds = () => ST.game('dr')[0];
const drLook = () => ({ girl: 0, dress: 'pajamas', tint: '#bfe0ff', shoes: 'ballet', head: '', face: '', neck: '', wand: '', bag: '', wings: '', clip: '', ring: '', nails: '' });
/* her look on this device: the girl and what she wears, by their names. When it is read, only what lies in the closet counts */
const DR_PARTS = ['dress', 'shoes', 'head', 'face', 'neck', 'wand', 'bag', 'wings', 'clip', 'ring', 'nails'];
function drKeep() {
  const L = DR.look, o = { girl: DR_GIRLS[L.girl][0], tint: Object.keys(DR_COL).find(c => DR_COL[c] === L.tint) || '' };
  for (const p of DR_PARTS) o[p] = L[p];
  try { API.setPrefs({ look: JSON.stringify(o) }); } catch (e) { /* the app's setPrefs never throws */ }
}
function drKept() {
  const L = drLook(), has = drHas(drRounds()), mine = (id, p) => typeof id === 'string' && has.has(id) && DR_THINGS[id][1] === p;
  let o = null;
  try { o = JSON.parse(API.prefs().look || 'null'); } catch (e) { /* a broken text: as on the first day */ }
  if (!o || typeof o !== 'object') return L;
  L.girl = Math.max(0, DR_GIRLS.findIndex(g => g[0] === o.girl));
  if (mine('c:' + o.tint, 'tint')) L.tint = DR_COL[o.tint];
  for (const p of DR_PARTS) if (mine(o[p], p)) L[p] = o[p];
  return L;
}
/* what is in the closet after n rounds */
function drHas(n) {
  const s = new Set(DR_FIRST);
  for (const c of Object.keys(DR_COL)) s.add('c:' + c);
  for (let i = 0; i < Math.min(n, DR_PARTY.length); i++) for (const id of DR_PARTY[i][1]) s.add(id);
  return s;
}
/* put a thing on (a second time: take it off, where that leaves her dressed). true when she wears it now */
function drWear(L, id, toggle) {
  const p = DR_THINGS[id][1];
  if (p === 'tint') { L.tint = DR_COL[id.slice(2)]; return true; }
  if (!p) return true;                                 // comb, brush, dryer: they do something and are put away
  if (toggle && L[p] === id && p !== 'dress') { L[p] = ''; return false; }
  L[p] = id;
  return true;
}
const drWears = (L, id) => { const p = DR_THINGS[id][1]; return p === 'tint' ? L.tint === DR_COL[id.slice(2)] : !!p && L[p] === id; };

/* ---- the words of a round (gameScreen's hooks) ---- */
const drMay = (a, b) => { const x = DR_THINGS[a][0], y = DR_THINGS[b][0]; return x !== y && !DR_NOT.has(pairKey(x, y)); };
function drOptions(id) {                                // the thing and one or two others of its row, each with another word
  const row = Object.keys(DR_THINGS).filter(o => DR_THINGS[o][2] === DR_THINGS[id][2] && drMay(id, o));
  const out = [id];
  for (const o of shuffle(row)) { if (out.length > (drRounds() ? 2 : 1)) break; if (out.every(q => drMay(q, o))) out.push(o); }
  return shuffle(out);
}
function drSurprise() {                                 // a party made up on the spot: no word and no place on her twice
  const out = [], word = o => DR_THINGS[o][0], at = o => DR_THINGS[o][1];
  for (const row of ['do', 'dress', 'tint', 'shoes', 'head', Math.random() < 0.5 ? 'clip' : 'ring', 'more', 'more']) {
    out.push(shuffle(Object.keys(DR_THINGS)).find(o => DR_THINGS[o][2] === row && out.every(q => word(q) !== word(o) && (!at(o) || at(q) !== at(o)))));
  }
  return ['Surprise Party', out];
}
function drDeck() {                                     // the next party; from here on she is ready for it
  const n = drRounds();
  DR.party = n < DR_PARTY.length ? DR_PARTY[n] : drSurprise();
  if (!DR.seen) DR.seen = drHas(n);
  const L = drLook(), q = DR.party[1].includes('pajamas') ? ['overalls', '#cfe8ff'] : ['pajamas', '#bfe0ff'];
  DR.back = DR.look;                                    // hers again, if this party is left before its end
  L.girl = DR.look ? DR.look.girl : 0; L.dress = q[0]; L.tint = q[1]; L.shoes = DR.party[1].includes('slippers') ? 'ballet' : 'slippers';
  DR.look = L;
  return DR.party[1].slice();
}

/* the captain's own lines of this game, as a word looks: they are shown while he says them */
const DR_LINES = { wear: ['MA lov-SHIM?', 'What do we wear?'], beautiful: ['EI-ze YO-fi!', 'How beautiful!'] };
const drLine = id => ({ id, he: voiceLine(id), tr: DR_LINES[id][0], en: DR_LINES[id][1] });

GAMES.push({
  id: 'dr', name: 'Dress-up', screen: 'dress', count: 'things', stickers: ['\ud83d\udc57', '\ud83c\udf80', '\ud83d\udc5b', '\ud83d\udc52'],
  free: true, home: 'closet', homeName: 'Closet', end: 'beautiful', get endWord() { return drLine('beautiful'); },
  deck: () => drDeck(), options: id => drOptions(id), word: id => drWord(id), tile: (id, box) => drTile(id, box, drWord(id).en), retile: (e, id, box) => drRetile(e, id, box),
  icon(x, s) { x.fillStyle = KC.floor; roundRectAt(x, 0, 0, s, s, s * 0.14); x.fill(); drDressIcon(x, s / 2, s * 0.12, s * 0.76); },
});

/* ---- the pictures ---- */
function drFree() {
  if (DR.art) for (const c of DR.art.tints.values()) freeCanvas(c);
  drDrop();
  DR.art = null; DR.mid = -1; DR.look = null; DR.back = null; DR.party = null; DR.said = false; DR.seen = null; DR.tab = 0;
}
const drCanvas = (w, h) => { const c = el('canvas'); c.width = w; c.height = h; return c; };
function drDrop() {                                     // stop asking for the picture
  const im = DR.im;
  DR.im = null; DR.p = null;
  if (im) { im.onload = im.onerror = null; im.src = ''; }
}
function drLoad() {                                     // the one picture: true when it is here, false when it did not come
  if (DR.mid !== MID) { drFree(); DR.mid = MID; DR.look = drKept(); }
  if (DR.art) return Promise.resolve(true);
  if (DR.p) return DR.p;
  const mid = MID, im = DR.im = new Image();
  return DR.p = new Promise(ok => {
    const end = good => {
      if (mid !== MID) { ok(false); return; }
      if (DR.im === im) { DR.im = null; DR.p = null; }
      if (good && !DR.art) DR.art = { img: im, t: KW.art.t, px: KW.art.px, tints: new Map() };
      ok(!!DR.art);
    };
    im.onload = () => { if (im.decode) im.decode().then(() => end(true), () => end(im.naturalWidth > 0)); else end(true); };
    im.onerror = () => end(false);
    im.src = 'kids/dress.webp?v=' + KW.art.v;
  });
}
/* while the picture comes, and when it does not: a card; then the screen that was asked for. On a slow line the picture goes on coming
   behind the card, and the screen opens when it is here. "Again" asks anew, unless the picture has begun to come: then it waits once more */
function drWait(box, then) {
  const back = UI.btn('\u2b05 Map', () => go('map'), { cls: 'kd-tomap' }), gen = GEN;
  const body = el('div', { class: 'kd-body kd-dr-wait' });
  let n = 0, late = 0;
  const here = me => me === n && gen === GEN && !!ROOT;
  const sorry = () => {
    if (body.querySelector('.kd-gm-few')) return;
    body.textContent = '';
    body.append(UI.card([UI.captain(72), el('p', { class: 'kd-gm-t' }, 'The closet did not open.'), UI.btn('\u21bb Again', again, { main: true, cls: 'kd-next' })], 'kd-gm-few'));
  };
  const wait = () => { body.textContent = ''; body.append(UI.captain(72), el('p', { class: 'kd-gm-t' }, 'Opening the closet\u2026')); };
  const again = () => {
    if (late < 2 && DR.im && DR.im.naturalWidth > 0) { ask(); return; }
    n++; late = 0; drDrop(); wait(); after(ask, 100);       // a moment later: at once, the browser would join the new try to the old one
  };
  const ask = () => {
    const me = ++n;
    wait();
    const end = good => { if (!here(me)) return; if (good) { n++; then(); } else sorry(); };
    drLoad().then(end, () => end(false));
    after(() => { if (here(me) && !body.querySelector('.kd-gm-few')) { late++; sorry(); } }, DR_LATE);
  };
  box.append(UI.top(back, el('h2', { class: 'kd-pl-title' }, 'Dress-up'), null), body);
  ask();
  return null;
}

/* a white tile with the thing and its English word in the strip under it, as UI.tile's */
function drTile(id, box, text) {
  const cv = el('canvas', { class: 'kd-pic', 'aria-hidden': 'true' });
  drTilePic(cv, id, box, picStrip(box).h);
  return [cv, UI.word(text, picStrip(box).fs)];
}
function drRetile(e, id, box) {
  drTilePic(e.querySelector('canvas'), id, box, picStrip(box).h);
  e.querySelector('.kd-pw').style.fontSize = picStrip(box).fs + 'px';
  e.style.width = box + 'px'; e.style.height = box + 'px';
}
function drTilePic(cv, id, box, strip) {
  drawPic(cv, '', box, 'tile', 0);
  const x = cv.getContext('2d');
  if (!x || !DR.art) return;
  const k = cv.width / box, h = box - strip - 6, w = box - 12;
  x.setTransform(k, 0, 0, k, 0, 0); x.imageSmoothingQuality = 'high';
  if (id.startsWith('c:')) { drPot(x, box / 2, 6 + h / 2, Math.min(w, h), DR_COL[id.slice(2)] || '#ffffff'); return; }
  const r = DR.art.t[id], s = Math.min(w / r[2], h / r[3]), white = DR_THINGS[id][1] === 'dress' && id !== 'rainbow';
  if (white) { x.shadowColor = 'rgba(20,18,58,0.55)'; x.shadowBlur = 5 * k; }                                      // a white dress on the white tile
  drPut(x, DR.art, id, box / 2 - r[2] * s / 2, -(5 + (h - r[3] * s) / 2), r[2] * s, r[3] * s, white ? DR_WHITE : '');
  const own = id + DR_WHITE;                              // the tile has its picture now
  if (DR.art.tints.has(own)) { freeCanvas(DR.art.tints.get(own)); DR.art.tints.delete(own); }
  x.shadowBlur = 0; x.shadowColor = 'transparent';
}
function drPot(x, cx, cy, s, col) {                      // a pot of paint that runs over
  const w = s * 0.66, t = cy - s * 0.30, b = cy + s * 0.44;
  x.save(); x.lineJoin = 'round';
  x.fillStyle = '#cfd3e6'; x.strokeStyle = OUTLINE; x.lineWidth = Math.max(1.5, s * 0.025);
  x.beginPath(); x.moveTo(cx - w / 2, t); x.lineTo(cx - w * 0.44, b); x.quadraticCurveTo(cx, b + s * 0.09, cx + w * 0.44, b); x.lineTo(cx + w / 2, t); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = col;
  x.beginPath(); x.ellipse(cx, t, w / 2, s * 0.11, 0, 0, 2 * Math.PI); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(cx - w * 0.47, t + s * 0.03); x.quadraticCurveTo(cx, t + s * 0.19, cx + w * 0.47, t + s * 0.03);
  for (const [px, py] of [[0.44, 0.30], [0.27, 0.22], [0.12, 0.52], [-0.05, 0.30], [-0.22, 0.42], [-0.38, 0.20], [-0.47, 0.16]]) x.quadraticCurveTo(cx + w * (px + 0.07), t + s * (py + 0.04), cx + w * px, t + s * py);
  x.closePath(); x.fill(); x.stroke();
  x.restore();
}
function drDressIcon(x, cx, top, h) {                    // a little dress, drawn (the button before the picture is there)
  x.save(); x.fillStyle = KC.pink; x.beginPath(); x.moveTo(cx - h * 0.16, top); x.lineTo(cx - h * 0.08, top + h * 0.10); x.lineTo(cx + h * 0.08, top + h * 0.10); x.lineTo(cx + h * 0.16, top);
  x.lineTo(cx + h * 0.15, top + h * 0.40); x.lineTo(cx + h * 0.42, top + h); x.lineTo(cx - h * 0.42, top + h); x.lineTo(cx - h * 0.15, top + h * 0.40); x.closePath(); x.fill();
  x.fillStyle = KC.yellow; x.fillRect(cx - h * 0.155, top + h * 0.37, h * 0.31, h * 0.07); x.restore();
}

/* ---- the girl ---- */
const DR_HEAD = 0.955, DR_ARM = [0.142, 0.425], DR_HAND = 0.535;
/* clothes: the arms' angle, their length, top, hem, width against height, the middle's shift, 1 = with sleeves: her shoulders stay inside */
const DR_CLOTHES = {
  gown: [0.60, 1, 0.480, -0.95, 1.10, 0, 0], tutu: [0.66, 1, 0.480, -0.486, 0.90, 0, 0], bowdress: [0.64, 1, 0.480, -0.70, 0.84, 0, 0], mermaid: [0.60, 1, 0.480, -0.95, 1.05, 0, 0],
  cape: [0.62, 1, 0.500, -0.66, 0.94, 0.012, 1], rainbow: [0.62, 1, 0.480, -0.80, 0.84, 0, 0], overalls: [0.60, 1, 0.505, -0.89, 0.92, 0, 1], pajamas: [0.16, 1.17, 0.510, -0.91, 0.92, 0, 1],
};
/* shoes: the pair's width, its bottom, 1 = her foot stands in them (the shoe's front stays over it) */
const DR_SHOES = { ballet: [0.345, -1.055, 1], glitter: [0.345, -1.055, 1], sneakers: [0.345, -1.035, 0], boots: [0.36, -1.03, 0], slippers: [0.38, -1.03, 0], skates: [0.40, -1.09, 0] };
/* on her head: width, the middle's x, bottom, turn, how much of it shows (the ends of the ears' band go into her hair), how much lower on each girl;
   Noa's hair is higher and wider */
const DR_HEADS = { crown: [0.50, 0, 0.23, 0, 1], tiara: [0.46, 0, 0.225, 0, 1], flowers: [0.70, 0, 0.17, 0, 1], ears: [1.10, 0, -0.30, 0, 0.5, [0.075, 0.12, 0.06]], bow: [0.40, 0.05, 0.21, 0.06, 1], partyhat: [0.33, 0.03, 0.26, 0.10, 1] };
const DR_UP = [0, 0.10, 0], DR_WIDE = [1, 1.12, 1];
const drTop = (girl, id) => { const f = DR_HEADS[id]; return DR_HEAD + f[2] + DR_UP[girl] - (f[5] ? f[5][girl] : 0); };       // where its bottom is
const DR_NAILS = { polish: ['#ff2f86'], polishrainbow: ['#f0474d', '#ffc928', '#35b85a', '#3f86f2', '#9b5cf0'] }, DR_TIPS = [[-0.024, -0.562], [-0.002, -0.574], [0.021, -0.574], [0.042, -0.560], [0.064, -0.522]];
const DR_FACES = { heartglasses: [0.52, -0.02], starglasses: [0.54, -0.015], roundglasses: [0.52, -0.02], mask: [0.56, 0] };

function drPiece(A, n, tint) {                          // a piece of the picture: [image, x, y, w, h]; a white one in a colour (the rainbow dress: only its white top)
  const r = A.t[n];
  if (!tint) return [A.img, r[0], r[1], r[2], r[3]];
  const k = n + tint;
  let c = A.tints.get(k);
  if (c) { A.tints.delete(k); A.tints.set(k, c); } else {           // the last DR_KEEP stay, the oldest goes
    c = drCanvas(r[2], r[3]);
    A.tints.set(k, c);
    if (A.tints.size > DR_KEEP) { const old = A.tints.keys().next().value; freeCanvas(A.tints.get(old)); A.tints.delete(old); }
    const g = c.getContext('2d');
    if (!g) return [A.img, r[0], r[1], r[2], r[3]];
    g.drawImage(A.img, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]);
    g.globalCompositeOperation = 'multiply'; g.fillStyle = tint; g.fillRect(0, 0, r[2], n === 'rainbow' ? Math.round(r[3] * 0.246) : r[3]);
    g.globalCompositeOperation = 'destination-in'; g.drawImage(A.img, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]);
  }
  return [c, 0, 0, r[2], r[3]];
}
function drNails(x, id) {                                // polish on her finger tips, in the arm's own place
  const c = DR_NAILS[id];
  if (c) DR_TIPS.forEach(([X, Y], i) => { x.fillStyle = c[i % c.length]; x.beginPath(); x.ellipse(X, -Y, 0.0105, 0.0145, (0.02 - X) * 6, 0, 2 * Math.PI); x.fill(); });
}
function drPut(x, A, n, X, Y, w, h, tint) { const p = drPiece(A, n, tint); x.drawImage(p[0], p[1], p[2], p[3], p[4], X, -Y, w, h); }        // its left top at (X, Y), up is +
function drOwn(x, A, n) { const r = A.t[n], k = 1 / A.px; drPut(x, A, n, r[4], r[5], r[2] * k, r[3] * k, ''); }              // a layer of a girl knows its place

/* x: the canvas; her hip at (cx, hy), one unit = U px. o: {t: seconds, mood: open | blink | happy | wow, sway: her head's turn, arm: more angle for the arms, still: 1 = no breath} */
function drGirl(x, A, L, cx, hy, U, o) {
  const G = DR_GIRLS[L.girl][0], t = o.still ? 0 : o.t || 0, C = DR_CLOTHES[L.dress], breathe = Math.sin(t * 2) * 0.004;
  const arm = C[0] + (o.arm || 0) + Math.sin(t * 1.7) * 0.02, P = C[6] ? [DR_ARM[0] - 0.022, DR_ARM[1] - 0.035] : DR_ARM;
  x.save(); x.translate(cx, hy); x.scale(U, U); x.imageSmoothingQuality = 'high';
  const hand = s => [s * (P[0] + Math.sin(arm) * DR_HAND * C[1]), P[1] - Math.cos(arm) * DR_HAND * C[1]];
  const arms = s => { x.save(); x.translate(s * P[0], -P[1]); x.scale(s, 1); x.rotate(-arm); x.scale(1, C[1]); drOwn(x, A, G + '_arm'); drNails(x, L.nails); x.restore(); };
  if (L.wings) { const r = A.t.wings, w = 1.22 * (0.95 - 0.05 * Math.sin(t * 3)), h = 1.22 * r[3] / r[2]; drPut(x, A, 'wings', -w / 2, 0.86, w, h, ''); }
  if (A.t[G + '_back']) drOwn(x, A, G + '_back');
  arms(1); arms(-1);
  const S = DR_SHOES[L.shoes], r = S && A.t[L.shoes], sh = S ? S[0] * r[3] / r[2] : 0, trousers = L.dress === 'overalls' || L.dress === 'pajamas', front = trousers && L.shoes === 'slippers';   // the rabbits' ears stand before the trousers
  const shoes = () => {
    x.save();
    if (trousers && !front) { x.beginPath(); x.rect(-1, -C[3] - 0.05, 2, 1); x.clip(); }                             // no boot beside a trouser leg
    drPut(x, A, L.shoes, -S[0] / 2, S[1] + sh, S[0], sh, ''); x.restore();
  };
  const body = () => {
    if (C[6]) { x.beginPath(); x.rect(-0.085, -1.6, 0.17, 1.3); x.rect(-1, -0.30, 2, 2); x.clip(); }
    drOwn(x, A, G + '_body');
  };
  x.save();
  if (S && S[2]) {                                       // flat shoes: the shoe, her foot in it, the shoe's front stays free
    const top = -(S[1] + sh);
    shoes(); x.beginPath(); x.rect(-1, -1.6, 2, 1.6 + top);
    for (const d of [-1, 1]) { const m = d * S[0] * 0.262; x.moveTo(m - 0.055, top - 0.01); x.lineTo(m + 0.055, top - 0.01); x.lineTo(m + 0.050, top + sh * 0.40); x.quadraticCurveTo(m, top + sh * 0.66, m - 0.050, top + sh * 0.40); x.closePath(); }
    x.clip(); body();
  } else body();
  x.restore();
  if (S && !S[2] && !front) shoes();
  const d = A.t[L.dress], H = C[2] - C[3], W = H * d[2] / d[3] * C[4];
  drPut(x, A, L.dress, -W / 2 + C[5], C[2] + breathe, W, H + breathe, L.tint);
  if (front) shoes();
  if (L.neck) { const n = A.t.necklace, w = 0.27; drPut(x, A, 'necklace', -w / 2, 0.478, w, w * n[3] / n[2], ''); }
  // her head and all that sits on it
  x.save(); x.translate(0, -0.60); x.rotate(o.sway || 0); x.translate(0, 0.60 - breathe);
  if (A.t[G + '_tails']) drOwn(x, A, G + '_tails');
  drOwn(x, A, G + '_head');
  if (o.mood && o.mood !== 'open') drOwn(x, A, G + '_' + o.mood);
  if (L.face) { const f = DR_FACES[L.face], q = A.t[L.face], h = f[0] * q[3] / q[2]; drPut(x, A, L.face, -f[0] / 2, DR_HEAD + f[1] + h / 2, f[0], h, ''); }
  if (L.head) {
    const f = DR_HEADS[L.head], q = A.t[L.head], w = f[0] * DR_WIDE[L.girl], h = w * q[3] / q[2], n = Math.round(q[3] * f[4]), rows = (a, b) => x.drawImage(A.img, q[0], q[1] + a, q[2], b, -w / 2, h * (a / q[3] - 1), w, h * b / q[3]);
    x.save(); x.translate(f[1], -drTop(L.girl, L.head)); x.rotate(f[3]); rows(0, n);
    if (n < q[3]) for (let i = 0; i < 12; i++) { x.globalAlpha = 1 - (i + 1) / 13; rows(n + 2 * i, 2); }               // the band's ends run out softly
    x.restore();
  }
  if (L.clip) { const q = A.t[L.clip], w = 0.20, h = w * q[3] / q[2]; x.save(); x.translate(-0.235, -(DR_HEAD + 0.20)); x.rotate(-0.35); drPut(x, A, L.clip, -w / 2, h / 2, w, h, ''); x.restore(); }       // over the flowers
  x.restore();
  // things in her hands, and the hand once more over them
  const grip = s => { const [hx, hY] = hand(s); x.save(); x.beginPath(); x.arc(hx, -hY, 0.062, 0, 7); x.clip(); arms(s); x.restore(); };
  if (L.wand) { const [hx, hY] = hand(1), q = A.t.wand, h = 0.62, w = h * q[2] / q[3]; x.save(); x.translate(hx, -hY); x.rotate(0.05); drPut(x, A, 'wand', -w * 0.22, h * 0.80, w, h, ''); x.restore(); grip(1); }
  if (L.bag) { const [hx, hY] = hand(-1), q = A.t.bag, w = 0.34, h = w * q[3] / q[2]; x.save(); x.translate(hx, -hY); x.rotate(Math.sin(t * 1.7) * 0.03); drPut(x, A, 'bag', -w / 2, 0.02, w, h, ''); x.restore(); grip(-1); }
  if (L.ring) { const [hx, hY] = hand(-1), q = A.t[L.ring], w = 0.15; drPut(x, A, L.ring, hx - w / 2, hY + w * 0.40, w, w * q[3] / q[2], ''); }
  x.restore();
}
/* where a thing goes on her, in units from her hip: [the middle's x, its y, its width]: it flies there */
const DR_AT = { tint: [0, -0.2, 0.5], neck: [0, 0.35, 0.27], bag: [-0.45, -0.15, 0.34], wand: [0.45, 0.2, 0.33], wings: [0, 0.35, 1.2], clip: [-0.235, 1.15, 0.2], ring: [-0.45, 0, 0.15] };
function drAim(A, L, id) {
  const p = DR_THINGS[id][1], r = A.t[id];
  if (DR_AT[p]) return DR_AT[p];
  if (p === 'dress') { const c = DR_CLOTHES[id], h = c[2] - c[3]; return [c[5], (c[2] + c[3]) / 2, h * r[2] / r[3] * c[4]]; }
  if (p === 'shoes') { const s = DR_SHOES[id]; return [0, s[1] + s[0] * r[3] / r[2] / 2, s[0]]; }
  if (p === 'head') { const f = DR_HEADS[id], w = f[0] * DR_WIDE[L.girl]; return [f[1], drTop(L.girl, id) + w * r[3] / r[2] / 2, w]; }
  if (p === 'face') return [0, DR_HEAD + DR_FACES[id][1], DR_FACES[id][0]];
  return DR_THINGS[id][0] === 'polish' ? [0.50, 0.06, DR_TOOL * r[2] / r[3]] : [0.44, 1.08, DR_TOOL * r[2] / r[3]];        // a tool
}
const DR_TOOL = 0.44;                                     // how long a comb is
const DR_HIGH = 3.02;                                     // from under her stage to the tip of the party hat, in units

/* the room: a wall, a light behind her, her round stage. It stands still, so it has a canvas of its own under the pictures
   and is drawn when the size changes; drNight lays the lamps of the show over it, on the game's canvas */
function drRoom(cv, W, H, cx, floor, U) {
  const k = Math.min(DPR(), 2, Math.sqrt(3e6 / (W * H))), x = cv.getContext('2d');
  cv.width = Math.round(W * k); cv.height = Math.round(H * k); cv.style.width = W + 'px'; cv.style.height = H + 'px';
  if (!x) return;
  x.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
  const g = x.createLinearGradient(0, 0, 0, floor);
  g.addColorStop(0, '#6f5bd6'); g.addColorStop(1, '#c58be8');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < W / 44 + 1; i += 2) x.fillRect(i * 44, 0, 44, floor);
  x.fillStyle = '#5a3fae'; x.fillRect(0, floor, W, H - floor);
  drSpot(x, cx, floor, U, 0.42);
  drStage(x, cx, floor, U);
}
function drSpot(x, cx, floor, U, a) {
  const y = floor - 1.25 * U, r = 1.25 * U, l = x.createRadialGradient(cx, y, r * 0.1, cx, y, r);
  l.addColorStop(0, 'rgba(255,255,255,' + a + ')'); l.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = l; x.beginPath(); x.arc(cx, y, r, 0, 2 * Math.PI); x.fill();
}
function drStage(x, cx, floor, U) {
  for (const [col, dy] of [['#e9b949', 0.05], ['#ffe9a8', 0.03], ['#fff7fb', 0]]) { x.fillStyle = col; x.beginPath(); x.ellipse(cx, floor + dy * U, 0.80 * U, 0.13 * U, 0, 0, 2 * Math.PI); x.fill(); }
}
function drNight(x, W, H, cx, floor, U, t, night) {
  x.fillStyle = 'rgba(20,12,60,' + (0.62 * night).toFixed(3) + ')'; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 5; i++) {
    const a = (i - 2) * 0.30 + Math.sin(t * 1.6 + i * 1.7) * 0.22, sx = W * (0.1 + 0.2 * i), len = H * 1.2;
    x.fillStyle = RAINBOW[i]; x.globalAlpha = 0.24 * night;
    x.beginPath(); x.moveTo(sx - 4, 0); x.lineTo(sx + 4, 0); x.lineTo(sx + Math.sin(a) * len + 46, Math.cos(a) * len); x.lineTo(sx + Math.sin(a) * len - 46, Math.cos(a) * len); x.closePath(); x.fill();
  }
  x.globalAlpha = night; drSpot(x, cx, floor, U, 0.35); drStage(x, cx, floor, U); x.globalAlpha = 1;
}
const drRoomCanvas = stage => { const c = el('canvas', { class: 'kd-dr-room', 'aria-hidden': 'true' }); stage.prepend(c); return c; };

/* her face: she blinks now and then; happy or astonished for a while when something happens */
function drFace() {
  const F = { mood: 'open', left: 0, next: 2.5, set(m, s) { F.mood = m; F.left = s; } };
  F.step = dt => {
    if (F.left > 0) { if ((F.left -= dt) <= 0) { F.mood = 'open'; F.next = 2 + Math.random() * 3; } return; }
    if ((F.next -= dt) <= 0) F.set('blink', 0.14);
  };
  return F;
}
/* a comb, brush, dryer or polish at work, p 0-1; sparks fly from it */
function drTool(x, A, id, cx, hy, U, p, t) {
  const r = A.t[id], polish = DR_THINGS[id][0] === 'polish', h = DR_TOOL * U, w = h * r[2] / r[3], at = drAim(A, null, id);
  const ax = at[0], ay = at[1] - (polish || id === 'dryer' ? 0 : 0.16 * Math.sin(p * 18.8));
  const a = Math.min(1, p * 6, (1 - p) * 6);
  x.save(); x.globalAlpha = Math.max(0, a); x.translate(cx + ax * U, hy - ay * U);
  if (id === 'dryer') { x.strokeStyle = 'rgba(255,255,255,0.85)'; x.lineWidth = Math.max(2, U * 0.018); x.lineCap = 'round'; for (let i = -1; i < 2; i++) { const q = (t * 2.4 + i * 0.3 + 1) % 1; x.beginPath(); x.moveTo(-w * 0.55 - q * U * 0.2, i * h * 0.13 - h * 0.18); x.lineTo(-w * 0.55 - q * U * 0.2 - U * 0.09, i * h * 0.13 - h * 0.18); x.stroke(); } }
  else x.rotate(polish ? 0.5 + Math.sin(p * 25) * 0.1 : 0.25);
  drPut(x, A, id, -w / 2, h / 2, w, h, ''); x.restore();
}

/* ---- the round's toy ---- */
SCREENS.dress = box => {
  if (!DR.art || DR.mid !== MID) return drWait(box, () => go('dress'));
  return gameScreen(box, GAMES.find(g => g.id === 'dr'), kit => {
    const S = { ph: 'go', t: 0, fly: null, drag: null, home: null, tool: null, wipe: null, conf: [], night: 0, put: [], hop: 0 };
    const D = { W: 0, H: 0 }, room = drRoomCanvas(kit.stage), F = drFace(), bits = gameBits(kit), A = DR.art, L = DR.look, title = DR.party[0];
    const P = gamePics(kit, { pick, asking: () => S.ph === 'ask', above: true, finger: (px, py, down, id) => { if (!down) pull(px, py, id); else if (Math.abs(px - D.cx) < D.U * 0.6 && py < D.floor && S.ph === 'ask') { F.set('happy', 0.9); S.hop = 1; FX.play('giggle'); } } });

    function layout(W, H) {
      D.W = W; D.H = H;
      const side = H < 340 && W > H * 1.6;                // a phone held sideways: she stands beside the pictures
      D.p = Math.max(96, Math.floor(side ? Math.min((W * 0.64 - 28) / 3, H - 74, 150) : Math.min((W - 8) / 3 - 8, 230, H * 0.30)));
      D.w = side ? W * 0.64 : W; D.tx = W - D.w / 2; D.cx = side ? W * 0.18 : W / 2;
      D.top = side ? Math.max(58, (H - D.p) / 2 + 14) : H - D.p - 8;
      const bottom = side ? H : D.top;
      D.U = Math.min((bottom - 12) / DR_HIGH, side ? W * 0.28 : W / 2.2); D.floor = bottom - 0.16 * D.U - 4; D.hy = D.floor - D.U;
      drRoom(room, W, H, D.cx, D.floor, D.U);
      if (kit.q && P.btns.length) place();
    }
    function place() {
      const n = kit.q.opts.length, gap = Math.min(22, (D.w - n * D.p) / (n + 1)), x0 = D.tx - (n * D.p + (n - 1) * gap) / 2 + D.p / 2;
      for (let i = 0; i < n; i++) P.place(i, x0 + i * (D.p + gap), D.top, D.p);
    }
    function next() { kit.ask(); S.ph = 'ask'; S.t = 0; drop(); S.home = null; P.fresh(D.p); place(); }

    /* a thing pulled off its tile goes with the finger; let go over her it is given to her, as with a tap. A finger that only
       slipped, and lets go on the same tile, was a tap, too */
    const onHer = (px, py) => (D.w < D.W ? px < D.W - D.w + 8 : py < D.top - 6);
    const tilt = (i, a) => { if (P.btns[i]) P.btns[i].style.opacity = a; };
    const drop = () => { const g = S.drag; if (g) { tilt(g.i, ''); S.drag = null; } return g; };
    function pull(px, py, id) {
      const f = kit.fingers.get(id), i = f ? P.btns.indexOf(f.b) : -1;
      if (i < 0 || S.ph !== 'ask' || P.btns[i].disabled) return;
      if (!S.drag || S.drag.i !== i) { drop(); P.hush(); FX.play('pop'); tilt(i, '0.45'); }
      S.drag = { i, id, px, py, what: kit.q.opts[i] }; S.home = null;
      if (onHer(px, py)) F.set('wow', 0.25);
    }
    ON(kit.stage, 'pointerup', e => {
      if (!S.drag || S.drag.id !== e.pointerId) return;
      const g = drop(), [px, py] = P.at(e);
      if (S.ph !== 'ask' || kit.over) return;
      if (onHer(px, py)) pick(g.i, [px, py]);
      else if (Math.abs(px - P.x[g.i]) < D.p / 2 && py > P.top[g.i] && py < P.top[g.i] + D.p) pick(g.i);
      else S.home = { i: g.i, what: g.what, px, py, p: 0 };                    // it goes back to its tile
    });
    ON(kit.stage, 'pointercancel', e => { if (S.drag && S.drag.id === e.pointerId) drop(); });

    function pick(i, from) {
      if (S.ph !== 'ask') return;
      const res = kit.pick(i);                            // the voice starts here, inside the tap (F6)
      if (res === 'right') give(i, from); else if (res === 'wrong') { P.wrong(i); S.hop = 0; F.set('blink', 0.5); } else P.early(i);
    }
    function give(i, from) {                              // the thing leaves its tile, or the finger, and flies to her
      const id = kit.q.opts[i];
      S.ph = 'fly'; S.t = 0; S.fly = { id, x: from ? from[0] : P.x[i], y: from ? from[1] : P.top[i] + D.p * 0.42 }; drop(); S.home = null;
      P.right(i); P.hush(); FX.play('place'); F.set('wow', DR_FLY + 0.1);
    }
    function on() {                                       // she has it
      const id = S.fly.id, spot = DR_THINGS[id][1], [ax, ay] = drAim(A, L, id), old = Object.assign({}, L);
      S.fly = null; S.ph = 'on'; S.t = 0;
      if (spot === 'tint') S.wipe = { old, p: 0 };
      drWear(L, id, false);
      if (DR_THINGS[id][2] === 'do') S.tool = { id, p: 0 };
      if (!S.put.includes(id)) S.put.push(id);
      kit.count(1); F.set('happy', 1.8); S.hop = 1; FX.play(spot === 'dress' ? 'up' : 'pop');
      bits.add(D.cx + ax * D.U, D.hy - ay * D.U, spot === 'dress' ? 26 : 14, D.U * (spot === 'dress' ? 1.7 : 1.1));
    }

    function step(dt) {
      S.t += dt; F.step(dt); bits.step(dt);
      S.hop = Math.max(0, S.hop - dt * 2.2);
      if (S.home && (S.home.p += dt / 0.25) >= 1) S.home = null;
      if (S.drag && !kit.fingers.get(S.drag.id)) drop();                        // a mouse let go outside the page
      if (S.wipe && (S.wipe.p += dt / (kit.rm ? 0.3 : 0.8)) >= 1) S.wipe = null;
      if (S.tool) {
        const w = S.tool; w.p += dt / DR_DO;
        const polish = DR_THINGS[w.id][0] === 'polish';
        if (Math.floor(w.p * 7) !== w.n) { w.n = Math.floor(w.p * 7); if (w.n < 6) bits.add(D.cx + (polish ? (w.n % 2 ? 0.45 : -0.45) : -0.30 + 0.11 * w.n) * D.U, D.hy - (polish ? 0 : 1.12 + 0.05 * (w.n % 2)) * D.U, 7, D.U * 0.6); }
        if (w.p >= 1) S.tool = null;
      }
      if (S.ph === 'go') { if (S.t > 1.1 && (!kit.talking() || S.t > 2.8)) next(); }
      else if (S.ph === 'fly') { if (S.t >= DR_FLY) on(); }
      else if (S.ph === 'on') {
        if (S.t > (kit.more() ? 1.3 : 1.8) && !S.tool && !S.wipe && kit.settled()) { if (kit.more()) next(); else show(); }
      } else if (S.ph === 'show') {
        S.night = Math.min(1, S.night + dt * 2);
        if (!kit.rm) { if (S.conf.length < 70) S.conf.push({ x: Math.random() * D.W, y: -10, v: D.H * (0.22 + Math.random() * 0.2), a: Math.random() * 6, c: RAINBOW[S.conf.length % 6], s: 5 + Math.random() * 5 }); }
        if (S.t > DR_SHOW) { S.ph = 'end'; S.t = 0; kit.finish(); }
      }
      for (const c of S.conf) { c.y += c.v * dt; c.a += dt * 4; if (c.y > D.H + 10 && S.ph === 'show') c.y = -10; }
      if (kit.q) P.view(dt, 0, 1);
    }
    /* she dances. The party counts from here on: who leaves now keeps the stars, the things and her look */
    function show() { S.ph = 'show'; S.t = 0; kit.save(); DR.back = null; drKeep(); P.clear(); F.set('happy', DR_SHOW + 6); FX.play('dance'); }

    function draw(x, W, H, t) {
      const party = S.ph === 'show' || S.ph === 'end', b = party && !kit.rm ? t * 7.2 : 0, hop = kit.rm ? 0 : S.hop * 0.05 * Math.abs(Math.sin(S.hop * 9)) + (party ? 0.05 * Math.abs(Math.sin(b)) : 0);
      if (S.night > 0) drNight(x, W, H, D.cx, D.floor, D.U, t, S.night);
      const o = { t, mood: F.mood, sway: party ? Math.sin(b) * 0.05 : 0, arm: party ? 0.25 + 0.30 * Math.sin(b) : 0, still: kit.rm }, hy = D.hy - hop * D.U;
      const girl = l => {
        x.save();
        if (party && !kit.rm) { x.translate(D.cx, D.floor); x.rotate(Math.sin(b) * 0.035); x.translate(-D.cx, -D.floor); }
        drGirl(x, A, l, D.cx, hy, D.U, o); x.restore();
      };
      if (S.wipe) {                                       // the colour runs down the dress
        const y = hy - (0.55 - 1.65 * S.wipe.p) * D.U;
        girl(S.wipe.old); x.save(); x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W, y);
        for (let i = 8; i >= 0; i--) x.lineTo(D.cx + (i / 4 - 1) * D.U * 0.8, y + (i % 2 ? 0.05 : -0.02) * D.U);
        x.lineTo(0, y); x.closePath(); x.clip(); girl(L); x.restore();
      } else girl(L);
      if (S.tool) drTool(x, A, S.tool.id, D.cx, hy, D.U, Math.min(1, S.tool.p), t);
      if (S.fly) {
        const f = S.fly, [ax, ay, aw] = drAim(A, L, f.id), p = Math.min(1, S.t / DR_FLY), e = 1 - (1 - p) * (1 - p), r = A.t[f.id], w1 = aw * D.U, w0 = r ? Math.min(D.p * 0.7, D.p * 0.6 * r[2] / r[3]) : D.p * 0.6, w = w0 + (w1 - w0) * e;
        const fx = f.x + (D.cx + ax * D.U - f.x) * e, fy = f.y + (hy - ay * D.U - f.y) * e - Math.sin(p * Math.PI) * D.U * 0.25;
        drThing(x, A, f.id, fx, fy, w, L.tint);
      }
      for (const g of [S.drag, S.home]) if (g) {          // under the finger, or on its way back
        const r = A.t[g.what], w = r ? Math.min(D.p * 0.7, D.p * 0.6 * r[2] / r[3]) : D.p * 0.6, p = g === S.home ? g.p : 0;
        drThing(x, A, g.what, g.px + (P.x[g.i] - g.px) * p, g.py - D.p * 0.12 + (P.top[g.i] + D.p * 0.42 - g.py + D.p * 0.12) * p, w, DR_WHITE);
      }
      bits.draw(x);
      if (S.ph === 'go') {                                // the party's name
        const p = kit.rm ? 1 : Math.min(1, S.t * 3), fs = Math.min(34, D.w * 0.088);
        x.save(); x.globalAlpha = p; x.translate(D.tx, D.top + D.p * 0.45); x.scale(0.7 + 0.3 * p, 0.7 + 0.3 * p);
        x.fillStyle = KC.panel; roundRectAt(x, -D.w * 0.44, -fs * 1.05, D.w * 0.88, fs * 2.1, fs); x.fill();
        x.fillStyle = KC.yellow; x.font = '700 ' + fs + 'px Fredoka,"Rubik",system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(title, 0, 2); x.restore();
      }
      for (const c of S.conf) { x.save(); x.translate(c.x, c.y); x.rotate(c.a); x.fillStyle = c.c; x.fillRect(-c.s / 2, -c.s / 3, c.s, c.s * 0.66); x.restore(); }
      if (S.ph === 'ask') P.light(x, t);
    }
    
    return { layout, step, draw, key: k => P.key(k), autoPick: i => { if (S.ph === 'ask') give(i); } };
  });
};
/* a thing by itself, its middle at (cx, cy), w px wide */
function drThing(x, A, id, cx, cy, w, tint) {
  if (id.startsWith('c:')) { drPot(x, cx, cy, w, DR_COL[id.slice(2)] || '#ffffff'); return; }
  const r = A.t[id], h = w * r[3] / r[2];
  drPut(x, A, id, cx - w / 2, -(cy - h / 2), w, h, DR_THINGS[id][1] === 'dress' ? tint : '');
}
/* the things this round brings into the closet: the round is counted right after this (kit.finish) */

/* ---- the closet ---- */
SCREENS.closet = box => {
  if (!DR.art || DR.mid !== MID) return drWait(box, () => go('closet'));
  if (DR.back) { DR.look = DR.back; DR.back = null; }          // a party was left before its end: her look from before it
  let has = drHas(drRounds());
  const news = DR.seen ? [...has].filter(id => !DR.seen.has(id)) : [];       // what came since the closet was last open: from a party, or from another device
  DR.seen = has;
  const rm = UI.reduced(), A = DR.art, L = DR.look, F = drFace();
  const cv = el('canvas', { class: 'kd-lv-cv kd-gm-cv', 'aria-hidden': 'true' }), x = cv.getContext('2d');
  const say = el('div', { class: 'kd-dr-say', 'aria-live': 'polite' });
  const party = UI.btn('\u25b6 Party', () => go('dress'), { main: true, unlock: true, cls: 'kd-dr-go' });
  const over = el('div', { class: 'kd-lv-over kd-gm-over' });
  const stage = el('div', { class: 'kd-stage kd-dr-stage' }, [cv, say, party]), room = drRoomCanvas(stage);
  const tabs = el('div', { class: 'kd-dr-tabs' }), tray = el('div', { class: 'kd-dr-tray' });
  const who = UI.btn('', () => { L.girl = (L.girl + 1) % DR_GIRLS.length; girl(); drKeep(); F.set('happy', 1.2); hop = 1; }, { cls: 'kd-dr-who' });
  const girl = () => {                                  // her face and name: a tap brings the next girl
    const c = el('canvas', { 'aria-hidden': 'true' }), k = DPR(), r = A.t[DR_GIRLS[L.girl][0] + '_head'], g = c.getContext('2d');
    c.width = c.height = Math.round(36 * k); c.style.width = c.style.height = '36px';
    if (g) { const s = c.width / Math.max(r[2], r[3]); g.imageSmoothingQuality = 'high'; g.drawImage(A.img, r[0], r[1], r[2], r[3], (c.width - r[2] * s) / 2, (c.width - r[3] * s) / 2, r[2] * s, r[3] * s); }
    for (const o of who.querySelectorAll('canvas')) freeCanvas(o);
    who.textContent = ''; who.append(c, UI.word(DR_GIRLS[L.girl][1], 15)); who.setAttribute('aria-label', DR_GIRLS[L.girl][1] + ', another girl');
  };
  box.classList.add('kd-gm-scr', 'kd-dr');
  const fingers = gameFingers(box);                    // a tap counts, too, while a thumb rests on the glass
  box.append(UI.top(UI.btn('\u2b05 Map', () => go('map'), { cls: 'kd-tomap' }), el('h2', { class: 'kd-pl-title' }, 'Closet'), who), stage, tabs, tray, over);
  girl();

  const bits = gameBits({ rm }), gen = GEN;
  let W = 0, H = 0, U = 0, cx = 0, floor = 0, hop = 0, tool = null, drag = null, t = 0, last = 0, talk = 0;

  function write(w, ms) {                               // what is said, shown for a while
    const me = ++talk;
    say.textContent = ''; say.append(UI.he(w.he), ...w.tr.split(' ').map(p => UI.tr(p)), el('span', { class: 'kd-pw' }, w.en)); say.classList.add('on');
    after(() => { if (me === talk) say.classList.remove('on'); }, ms);
  }
  
  function tell(id) { const w = drWord(id); write(w, 3200); AU.sayWord(w, false); }
  function use(id, b, pulled) {                         // a tap puts it on or off; pulled onto her it goes on
    const on = drWear(L, id, !pulled), p = DR_THINGS[id][1], at = drAim(A, L, id);
    if (on && DR_THINGS[id][2] === 'do') tool = { id, p: 0 };
    if (on) { bits.add(cx + at[0] * U, floor - U - at[1] * U, 14, U * 1.1); F.set('happy', 1.4); hop = 1; }
    FX.play('pop'); UI.anim(b, 'pop'); tell(id); marks(); drKeep();
  }
  /* a thing pulled out of the tray goes with the finger, and she puts it on when it is let go over her (a slide along the tray scrolls it) */
  const at = e => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  ON(box, 'pointermove', e => {
    const f = fingers.get(e.pointerId), id = f && f.slid && f.b && f.b.getAttribute('data-thing');
    if (!id || over.classList.contains('on') || (drag && drag.who !== e.pointerId)) return;
    const [px, py] = at(e);
    drag = { id, who: e.pointerId, b: f.b, px, py };
    if (px > 0 && px < W && py > 0 && py < H) F.set('wow', 0.25);
  });
  ON(box, 'pointerup', e => {
    const g = drag;
    if (!g || g.who !== e.pointerId) return;
    drag = null;
    const [px, py] = at(e);
    if (px > 0 && px < W && py > 0 && py < H && box.contains(g.b)) use(g.id, g.b, true);
  });
  ON(box, 'pointercancel', e => { if (drag && drag.who === e.pointerId) drag = null; });
  const marks = () => {
    for (const b of tray.children) { const id = b.getAttribute('data-thing'); if (!id) continue; const on = drWears(L, id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
  };
  function fill() {                                     // the things of the open tab: hers first, then the parcel that waits at the party
    for (const c of tray.querySelectorAll('canvas')) freeCanvas(c);
    tray.textContent = ''; tray.scrollLeft = 0;
    const all = Object.keys(DR_THINGS).filter(id => DR_TABS[DR.tab][2].includes(DR_THINGS[id][1])), size = Math.max(96, Math.min(150, Math.round((box.clientHeight || 568) * 0.125)));
    for (const id of all.filter(i => has.has(i))) {
      const b = UI.btn(drTile(id, size, drWord(id).en), () => use(id, b), { cls: 'kd-picb kd-dr-t', aria: drWord(id).en, sound: false });
      b.setAttribute('data-thing', id); tray.append(b);
    }
    if (all.some(i => !has.has(i))) tray.append(UI.btn(UI.tile('\ud83c\udf81', size, 'Party'), () => go('dress'), { cls: 'kd-picb kd-dr-more', aria: 'More at the party', unlock: true }));
    [...tabs.children].forEach((b, i) => { b.classList.toggle('on', i === DR.tab); b.setAttribute('aria-pressed', String(i === DR.tab)); });
    marks();
    try { Promise.resolve(API.preload([...new Set(all.filter(i => has.has(i)).map(id => drWord(id).he))])).then(() => {}, () => {}); } catch (e) { /* the app's preload never throws */ }
  }
  DR_TABS.forEach((q, i) => tabs.append(UI.btn([el('span', { class: 'kd-ic' }, q[1]), UI.word(picWord('dress', q[0]), 14)], () => { DR.tab = i; fill(); }, { cls: 'kd-over' })));
  fill();

  function layout() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h || (w === W && h === H)) return;
    W = w; H = h;
    const k = Math.min(DPR(), 2, Math.sqrt(3e6 / (W * H)));
    cv.width = Math.round(W * k); cv.height = Math.round(H * k); cv.style.width = W + 'px'; cv.style.height = H + 'px';
    if (x) x.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
    U = Math.min((H - 10) / DR_HIGH, W / 2.4); floor = H - 0.16 * U - 6;
    cx = W > 620 ? W / 2 : Math.max(W * 0.34, U * 0.64);       // on a phone she stands left: the word and Party have the right side
    drRoom(room, W, H, cx, floor, U);
  }
  function draw() {
    if (!x || !W) return;
    x.clearRect(0, 0, W, H);
    const hy = floor - U - (rm ? 0 : hop * 0.05 * Math.abs(Math.sin(hop * 9)) * U);
    drGirl(x, A, L, cx, hy, U, { t, mood: F.mood, still: rm });
    if (tool) drTool(x, A, tool.id, cx, hy, U, Math.min(1, tool.p), t);
    if (drag) { const r = A.t[drag.id]; drThing(x, A, drag.id, drag.px, drag.py - 10, r ? Math.min(84, 72 * r[2] / r[3]) : 72, DR_WHITE); }
    bits.draw(x);
  }
  function loop(ts) {
    RAF = 0;
    if (gen !== GEN || !ROOT) return;
    try {
      RAF = requestAnimationFrame(loop);
      if (last && ts - last < 30) return;                // 30 pictures a second are enough here
      const dt = last ? Math.min(0.1, (ts - last) / 1000) : 0;
      last = ts; t += dt; F.step(dt); bits.step(dt); hop = Math.max(0, hop - dt * 2.2);
      if (tool && (tool.p += dt / DR_DO) >= 1) tool = null;
      if (drag && !fingers.get(drag.who)) drag = null;     // a mouse let go outside the page
      draw();
    } catch (e) { cancelAnimationFrame(RAF); RAF = 0; fail(e); }
  }
  layout(); draw();
  ON(stage, 'pointerdown', e => { if (e.target === stage || e.target === cv || e.target === room) { F.set('happy', 0.9); hop = 1; FX.play('giggle'); } });

  /* the parcel from the party: what is new in the closet */
  if (news.length) {
    const grid = el('div', { class: 'kd-dr-new' }, news.slice(0, DR_NEWS).map(id => { const s = el('div', { class: 'kd-dr-nt', 'data-new': id }, drTile(id, 78, drWord(id).en)); return s; }));
    if (news.length > DR_NEWS) grid.append(el('p', { class: 'kd-gm-t kd-dr-and' }, 'and ' + (news.length - DR_NEWS) + ' more'));
    const close = UI.btn('\u25b6 Look', () => { over.classList.remove('on'); for (const c of over.querySelectorAll('canvas')) freeCanvas(c); over.textContent = ''; F.set('wow', 1); }, { main: true, cls: 'kd-next' });
    over.append(UI.card([el('h2', { class: 'kd-lv-ptitle' }, [el('span', { class: 'kd-ic' }, '\ud83c\udf81'), ' New in your closet']), grid, close], 'kd-dr-parcel')); over.classList.add('on'); gameCalm(over);
    AU.sayWord(drWords().get('gift'), false);
  } else if (!DR.said) { AU.sayLine('wear'); write(drLine('wear'), 4200); }              // the first time: "What do we wear?"
  DR.said = true;
  RAF = requestAnimationFrame(loop);
  return {
    resize: layout, hide() { last = 0; },
    state() {                                            // the record changed (another device's parties came in): what is new lies in the trays at once
      const h = drHas(drRounds());
      if (h.size === has.size) return;
      const s = [tray.scrollLeft, tray.scrollTop];
      has = DR.seen = h; fill(); tray.scrollLeft = s[0]; tray.scrollTop = s[1];
    },
  };
};
/* the Star Map's own button for it (21-map.js) */
const drMapButton = () => UI.btn([el('span', { class: 'kd-ic' }, '\ud83d\udc57'), UI.word('Dress-up', 20)], () => go('closet'), { cls: 'kd-dr-map' + (drRounds() ? '' : ' kd-new'), unlock: true, aria: 'Dress-up' });


/* === 95-mount.js === */
/* ---------- Kids mount and unmount (notes/kids/SPEC-KIDS.md 8.2, 8.4) ----------
   window.TWKids is the module's only global. mount(root, api, opts): root is the app's open shadow root, api the
   frozen api of 8.2 (17 members), opts.name the name of the child who plays ('' or nothing when the app has one player: XK14).
   unmount() is idempotent and safe before mount. */
let RO = null;       // the ResizeObserver on #kd

function twkMount(root, api, opts) {
  if (!api || api.v !== 1) throw new Error('api version');
  if (ROOT) twkUnmount();
  API = api; MID++; ROOT = root; NAME = opts && typeof opts.name === 'string' ? opts.name : '';
  ASKED.day = -1; LOSSES.clear(); NEWBOT_SEEN.clear();      // another child may play now: what this page remembers of the one before does not count for them
  root.innerHTML = '<style>' + KD_CSS + '</style><div id="kd" class="kd"></div>';
  api.on('key', onKey); api.on('hide', onHide); api.on('state', onState);
  ST.load(api.state()); FX.init();
  if (window.ResizeObserver) { RO = new ResizeObserver(onResize); RO.observe($('kd')); }
  go('map');
  
}
function twkUnmount() {
  if (!ROOT) return;
  MID++;                                                   // every async continuation checks its MID and stops
  try { API.stop(); } catch (e) {}
  cancelAnimationFrame(RAF); RAF = 0; clearAll(); OFFALL();
  if (RO) { RO.disconnect(); RO = null; }
  FX.off();                                                 // disconnect the master gain; never suspend or close the context
  if (CV) { CV.width = 0; CV.height = 0; }                  // free the canvas backing store
  for (const c of ROOT.querySelectorAll('canvas')) { c.width = 0; c.height = 0; }   // the DOM pictures
  SPR.forEach(c => { c.width = 0; c.height = 0; }); SPR.clear();                     // the sprite cache (2.11)
  drFree();                                                 // the Dress-up game's picture (44-dress.js)
  LV = null; CV = null; CTX = null; CUR = null; GEN++;
  try { API.on('key', null); API.on('hide', null); API.on('state', null); } catch (e) {}
  ROOT = null; API = null;
}
window.TWKids = Object.freeze({ v: 1, mount: twkMount, unmount: twkUnmount });


})();
