export const CAVE_CSS = `
:root:not(.interactive) .js, .interactive #wines .extra, dialog:not([open]) { display: none }
:root:has(dialog[open]) { overflow: hidden }
#collection { scroll-margin-top: 10px; outline: none }
.stats, .actions > button, .overview, .overview button, .toolbar, .search, .sort, .views,
.filters, .colors, .filters button, .toggle, .summary, #active, .spec, .quantity, .condition,
.sheet-head, #pager, #pager button, .extra ul { display: flex; align-items: center }
.stats { flex-wrap: wrap; gap: 6px 14px; color: #fff4e4; font-size: 15px; letter-spacing: .012em }
.stats span + span::before { content: '·'; margin-right: 14px; color: var(--apricot) }
.actions button:not(.cta) { gap: 9px; min-height: 44px; font-size: 14px; font-weight: 550 }
.actions button:not(.cta):hover { color: var(--apricot) }
#favorites b { background: var(--apricot); color: var(--ink); padding: 1px 6px; border-radius: 20px; font-size: 11px }
#favorites[aria-pressed=true] { color: var(--apricot) }
#favorites[aria-pressed=true] svg, .save[aria-pressed=true] svg { fill: currentColor }
#find { padding-inline: 9px; margin-right: -9px }
#find .icon { width: 21px; height: 21px }
/* The four cellar totals double as filters. The counts always describe the full inventory. */
.urgent { --accent: #a4382c; --wash: #ffe6dc }
.ready { --accent: #37634e; --wash: #e2eddc }
.wait { --accent: #4e5a89; --wash: #e6e9f5 }
.neutral, .out { --accent: #75604d; --wash: #ede6dc }
.overview { border-bottom: 1px solid var(--line); padding: 16px 0 }
.overview button {
  justify-content: center; flex: 1; min-height: 54px; gap: 12px; position: relative;
  border-radius: 8px; color: var(--accent); transition: background .25s, color .25s;
}
.overview button + button::before { content: ''; width: 1px; height: 25px; position: absolute; left: 0; background: var(--line) }
.overview strong { font: 33px/1 var(--display); letter-spacing: -.045em }
.overview span { font-size: 14px; font-weight: 520; color: var(--ink) }
.overview svg { width: 23px; height: 23px; stroke-width: 1.45; transition: transform .5s var(--ease) }
.overview button:disabled { cursor: default; opacity: .58 }
.overview button:enabled:hover { background: var(--wash) }
.overview button:enabled:hover svg { transform: translateY(-2px) rotate(-9deg) }
.overview button[aria-pressed=true] { background: var(--wash); box-shadow: inset 0 -2px var(--accent) }
.overview button[aria-pressed=true] span { color: var(--accent); font-weight: 650 }
/* Catalogue tools */
.controls { margin: 32px 0 22px; font-size: 14px }
.toolbar, .filters, .summary { flex-wrap: wrap; gap: 12px }
.toolbar h2 { font-size: clamp(33px, 3vw, 46px); margin-right: auto }
.search, .views, .sort, .filters button { background: var(--card); border: 1px solid var(--line) }
.search, .views, .sort { height: 44px; border-radius: 10px }
.search { color: var(--muted); padding: 0 12px; gap: 8px; width: min(25vw, 320px) }
.search:focus-within, .sort:focus-within { border-color: var(--wine); box-shadow: 0 0 0 3px #80283c17 }
.search input { min-width: 0; width: 100%; border: none; appearance: none; outline: none; color: var(--ink); background: transparent }
.search input::placeholder { color: var(--muted); opacity: 1 }
kbd { display: inline-grid; place-items: center; border-radius: 4px; border: 1px solid var(--line); padding: 0 6px; font-size: 13px }
.search:focus-within kbd, .search:has(input:not(:placeholder-shown)) kbd { display: none }
.sort { position: relative; gap: 7px; font-size: 13px; padding-right: 9px }
.sort .icon { position: absolute; left: 11px; pointer-events: none }
.sort select { background: none; height: 100%; padding-left: 34px; border: 0; outline: none; max-width: 100% }
.views { padding: 3px; gap: 2px }
.views button, .save, .close { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 7px; color: var(--muted); transition: color .22s, background .22s }
.views button[aria-pressed=true], .colors button[aria-pressed=true] { background: var(--ink); color: white; border-color: var(--ink) }
.filters { margin-top: 21px; gap: 10px }
.colors { gap: 7px; flex-wrap: wrap }
.filters button { border-radius: 999px; gap: 8px; min-height: 39px; padding: 8px 15px; font-size: 13px; font-weight: 530; transition: all .25s var(--ease); text-align: left }
.filters button:hover { border-color: var(--muted) }
.filters button:active { transform: scale(.96) }
.colors small { opacity: .78; font-size: 12px }
.filters .dish { background: transparent; border-color: #c9bbb1 }
.filters .dish[aria-pressed=true] { color: var(--wine); border-color: var(--wine); background: #f6e4e1 }
.toggle { cursor: pointer; margin-left: auto; gap: 9px; min-height: 39px; color: #5b4e4e; font-size: 13px }
.toggle input { margin: 0; cursor: pointer; appearance: none; width: 34px; height: 20px; border-radius: 20px; background: #b2a59e; padding: 3px; transition: background .2s }
.toggle input::before { content: ''; display: block; border-radius: 50%; width: 14px; height: 14px; background: white; transition: transform .3s var(--ease) }
.toggle input:checked { background: var(--wine) }
.toggle input:checked::before { transform: translateX(14px) }
.summary { margin-top: 14px; font-size: 13px; color: var(--muted) }
#active { gap: 6px; flex-wrap: wrap; min-width: 0 }
#active button { padding: 6px 11px; border-radius: 8px; color: var(--wine); background: #f4e4df; text-align: left }
#choose { color: var(--wine); font-weight: 600; min-height: 34px; margin-left: auto }
.reset { color: var(--wine); text-decoration: underline; text-underline-offset: 3px; min-height: 34px }
/* Paper, glass, foil. Each colour has a different wash and reflected light. */
.rouge { --hue: #9f334a; --tint: #ead0c8 }
.blanc { --hue: #c59830; --tint: #e8e4be }
.rose { --hue: #f19080; --tint: #f9d6c2 }
.bulles { --hue: #ab8842; --tint: #f2dbaf }
.other { --hue: #76785d; --tint: #d8decb }
.swatch { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--hue); box-shadow: inset 0 0 0 1px #39191117; flex: none }
.swatch.bulles { background: transparent; border: 1.5px solid var(--hue); box-shadow: 3px -4px 0 -3px var(--hue), -4px -2px 0 -3px var(--hue) }
#wines { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: clamp(16px, 1.6vw, 26px) }
.card {
  display: grid; grid-template-columns: 31% minmax(0,1fr); grid-template-rows: 1fr auto;
  position: relative; isolation: isolate; background: var(--card); border-radius: 15px;
  box-shadow: 0 0 0 1px #48281919, 0 3px 8px #39162305; overflow: hidden;
  transition: transform .45s var(--ease), box-shadow .45s var(--ease);
}
#wines .card { animation: arrive .56s calc(var(--order) * 42ms) var(--ease) backwards }
.still {
  min-height: 202px; display: grid; place-items: center; position: relative; overflow: hidden;
  background: linear-gradient(145deg,#ffffff63,transparent 40%,#72513315), var(--tint);
}
.still::before, .still::after { content: ''; position: absolute; pointer-events: none }
.still::before {
  inset: 0; background: repeating-radial-gradient(ellipse 120% 44% at 4% 95%, transparent 0 7px, var(--hue) 7.5px 8px, transparent 8.5px 10px);
  opacity: .26; mask-image: linear-gradient(transparent 18%,#000 92%);
}
.still::after { top: 0; left: -20%; width: 140%; height: 100%; transform: translateX(-90%) skew(-19deg); transition: transform .9s var(--ease); background: linear-gradient(90deg,transparent,#fff6,transparent) }
.still svg {
  position: absolute; inset: 0; margin: auto; height: 80%; max-height: 200px; width: 56%; overflow: visible;
  transform: rotate(-9deg); filter: drop-shadow(6px 8px 4px #39172840);
  transition: transform .65s var(--ease), filter .65s;
}
.identity { align-self: center; padding: 22px clamp(15px,1.55vw,24px) }
.origin, .extra h4 { font: 650 11px/1.45 -apple-system,system-ui,sans-serif; text-transform: uppercase; letter-spacing: .13em; color: var(--wine) }
.origin { padding-right: 27px; margin-bottom: 10px }
.identity h3 { font-size: clamp(25px,2.05vw,32px); line-height: 1.04; letter-spacing: -.034em }
.cuvee { font: italic 20px/1.1 var(--display); color: #805a50; margin-top: 4px; letter-spacing: -.015em }
.spec { margin-top: 20px; font-size: 13px; font-weight: 530; gap: 7px }
.quantity { color: var(--muted); margin: 5px 0 0 -4px; font-size: 13px; gap: 3px }
.quantity .icon { width: 17px; height: 17px }
.condition { grid-column: 1/-1; padding: 14px 18px; gap: 5px 10px; flex-wrap: wrap; justify-content: space-between; border-top: 1px solid #48281917; font-size: 12px; color: var(--muted) }
.condition span:first-child { color: var(--accent); font-weight: 600 }
.condition span:first-child::before { content: ''; display: inline-block; width: 7px; height: 7px; border-radius: 50%; margin: 0 8px 1px 0; background: var(--accent); box-shadow: 0 0 0 3px var(--wash) }
.inspect { position: absolute; inset: 0; border-radius: inherit }
.inspect:focus-visible { outline-offset: -3px }
.save { position: absolute; top: 9px; right: 8px; border-radius: 50%; color: #856e69 }
.save:hover, .close:hover { background: #f7eae3; color: var(--wine) }
.save[aria-pressed=true] { color: #ad3446 }
.save[aria-pressed=true] svg { animation: cork .46s var(--ease) }
@keyframes cork { 40% { transform: scale(1.3) rotate(-9deg) } }
.pick { box-shadow: 0 0 0 1.5px #bd8053, 0 5px 18px #5937250e }
.pick-flag { display: none }
.pick .pick-flag { position: absolute; left: 9px; top: 9px; display: grid; place-items: center; border-radius: 50%; width: 27px; height: 27px; color: #ffe2ac; background: var(--wine); pointer-events: none }
.pick-flag .icon { width: 16px; height: 16px }
.out .still { filter: grayscale(.85); opacity: .7 }
@media (hover: hover) {
  .interactive #wines .card:hover { transform: translateY(-4px); box-shadow: 0 0 0 1px #98634869,0 15px 30px #42172112 }
  #wines .card:hover .still svg { transform: rotate(0) scale(1.055); filter: drop-shadow(2px 9px 5px #4c2a2a52) }
  .card:hover .still::after { transform: translateX(100%) skew(-19deg) }
}
#wines.compact { grid-template-columns: minmax(0,1fr); gap: 10px }
.compact .card { grid-template-columns: 75px minmax(0,1fr) minmax(180px,25%); grid-template-rows: auto; padding-right: 52px; border-radius: 10px }
.compact .still { min-height: 92px }
.compact .still svg { height: 78px }
.compact .identity { display: grid; grid-template-columns: 1fr minmax(100px,31%); gap: 4px 14px; align-items: center; padding: 13px 18px }
.compact .identity h3 { font-size: 23px; grid-column: 1 }
.compact .cuvee { grid-column: 1; font-size: 17px }
.compact .spec, .compact .quantity { grid-column: 2; grid-row: 1/3; margin-top: 0 }
.compact .quantity { grid-row: 3 }
.compact .origin { margin: 0; padding: 0 }
.compact .condition { border: 0; grid-column: 3; align-self: center; align-items: start; flex-direction: column; padding: 0 8px }
.compact .save { top: calc(50% - 18px) }
.compact .pick-flag { width: 18px; height: 18px; left: 4px; top: 4px }
#empty { text-align: center; color: var(--muted); padding: 42px 12px; border: 1px dashed #c6b4a5; border-radius: 15px }
#empty h2 { font-size: 34px; color: var(--ink); margin: 12px 0 }
#empty svg { color: var(--wine); width: 38px; height: 38px }
#empty button { margin-top: 20px }
/* Native dialogs retain focus and escape-key behaviour. */
dialog {
  color: var(--ink); background: var(--card); border: none; border-radius: 22px; padding: 0;
  box-shadow: 0 28px 120px #1c0a1e42; width: min(600px, 100% - 32px); max-width: none;
  max-height: 88vh; max-height: 88dvh; overscroll-behavior: contain;
}
dialog[open] { animation: uncork .38s var(--ease) }
dialog::backdrop { background: #1a0a1bb0; backdrop-filter: blur(6px); animation: shade .26s ease-out }
@keyframes uncork { from { opacity: 0; transform: translateY(22px) scale(.975) } }
@keyframes shade { from { opacity: 0 } }
.close { position: absolute; top: 12px; right: 12px; background: var(--paper); color: var(--ink); border-radius: 50%; z-index: 1 }
.sheet, .no-pick { padding: 32px }
.sheet .eyebrow, .sheet-head .eyebrow { color: var(--wine); padding-right: 36px }
.sheet h2 { margin: 16px 0 10px; font-size: clamp(33px, 4vw, 45px) }
.sheet p:not(.eyebrow), .no-pick { color: var(--muted); font-size: 14px }
.bars, .choices { display: grid; margin-top: 22px; gap: 8px }
.choices { grid-template-columns: repeat(2,minmax(0,1fr)) }
.bars button, .choices button { display: flex; align-items: center; justify-content: space-between; text-align: left; gap: 12px; padding: 12px 14px; border-radius: 11px; border: 1px solid var(--line); font-size: 14px; transition: background .2s }
.choices b { color: var(--wine) }
.choices button:disabled { opacity: .5; cursor: not-allowed }
.choices button[aria-pressed=true], .choices button:enabled:hover { background: #f6ebe4; border-color: #b67e65 }
.bars button { font-size: 16px; border: 0; background: var(--paper) }
.bars button:hover { background: var(--wash) }
.bars b { color: var(--accent); width: 4ch; text-align: right }
.bars i { position: relative; flex: 1; height: 11px; background: #3927310c; border-radius: 30px }
.bars i::before, .timeline i { content: ''; position: absolute; inset: 0; border-radius: inherit; background: var(--accent); transform-origin: left; animation: pour .68s var(--ease) }
.bars i::before { width: var(--fill) }
@keyframes pour { from { transform: scaleX(0) } }
.sheet-head, #pager { justify-content: space-between; padding: 0 24px; height: 60px; position: sticky; background: var(--card); z-index: 2 }
.sheet-head { top: 0; border-bottom: 1px solid var(--line) }
#detail .card { border-radius: 0; box-shadow: none; grid-template-columns: 35% minmax(0,1fr) }
#detail .identity { padding: 28px }
#detail h3 { font-size: 38px }
#detail .cuvee { font-size: 25px }
#detail .still { min-height: 260px }
#detail .still svg { transform: none; max-height: 260px }
#detail .condition { background: var(--wash); padding: 16px 26px; font-size: 14px }
.extra { padding: 20px 26px 28px; grid-column: 1/-1; font-size: 15px }
.extra h4 { margin: 22px 0 8px }
.extra ul { list-style: none; margin: 0; padding: 0; flex-wrap: wrap; gap: 6px }
.extra li { font-size: 13px; background: var(--paper); border-radius: 18px; padding: 6px 12px }
.extra .match { background: var(--wine); color: white }
.notes { white-space: pre-line; line-height: 1.7 }
.timeline { margin: 20px 0 0 }
.timeline div { background: #ece6df; height: 8px; position: relative; border-radius: 6px }
.timeline .end-point { width: 8px; transform: translateX(-50%); animation: none }
.timeline b { position: absolute; width: 2px; height: 20px; top: -6px; background: var(--ink); box-shadow: 0 0 0 1px var(--card) }
.timeline p { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); margin-top: 9px }
#pager { bottom: 0; border-top: 1px solid var(--line); color: var(--muted); font-size: 13px }
#pager button { gap: 8px; min-height: 44px; color: var(--wine); font-weight: 550 }
#pager button:first-child svg { transform: rotate(180deg) }
@media (max-width: 1120px) {
  #wines { grid-template-columns: repeat(2, minmax(0,1fr)) }
  .identity { padding: 20px }
  .identity h3 { font-size: 28px }
  .overview button { gap: 8px }
  .overview span { font-size: 13px }
}
@media (max-width: 920px) {
  .toolbar { gap: 10px }
  .toolbar h2 { font-size: 33px }
  .search { min-width: 180px; width: 24vw }
  kbd { display: none }
  .overview { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 5px; padding: 12px 0 }
  .overview button { justify-content: flex-start; padding: 0 6%; min-height: 42px }
  .overview button:nth-child(odd)::before { display: none }
  .overview strong { font-size: 28px }
  .filters button { padding-inline: 12px }
  .colors { gap: 6px }
}
@media (max-width: 800px) {
  .toolbar { display: grid; grid-template-columns: minmax(0,1fr) auto }
  .toolbar h2 { grid-area: 1/1 }
  .views { grid-area: 1/2; justify-self: end }
  .search { width: auto; min-width: 0 }
  .search input { font-size: 16px }
  .filters { gap: 6px; margin-top: 10px }
  .colors { width: 100%; flex-wrap: nowrap; overflow-x: auto; padding: 6px; margin: 0 -6px; scrollbar-width: thin }
  .colors button { flex: none; max-width: 85% }
  .identity { padding: 19px 15px }
  .identity h3 { font-size: 25px }
  .condition { padding: 12px 14px }
  .compact .identity { display: block }
  .compact .origin, .compact .quantity { display: none }
  .compact .spec { margin-top: 6px }
}
@media (max-width: 700px) {
  #wines { grid-template-columns: minmax(0,1fr) }
  .identity { padding: 20px }
  .identity h3 { font-size: 28px }
  .controls { margin: 20px 0 15px }
  .mast nav span { display: none }
  #favorites { gap: 3px }
  .mast nav > button { min-width: 39px; justify-content: center }
  #find { margin: 0 -7px 0 0 }
  .stats { font-size: 13px; gap: 5px 8px }
  .stats span + span::before { margin-right: 8px }
  .intro .actions { gap: 5px 15px }
  .actions button:not(.cta), .cta { font-size: 13px; gap: 7px }
  .actions .cta { padding-inline: 16px }
  .actions .i-arrow { display: none }
  .overview button { padding: 0 4px; gap: 7px }
  .overview button:nth-child(even) { padding-left: 10px }
  .overview svg { width: 18px }
  .overview span { font-size: 12px }
  .overview strong { font-size: 24px }
  .compact .card { grid-template-columns: 64px minmax(0,1fr); padding: 0; grid-template-rows: 1fr auto }
  .compact .still { grid-row: 1/3 }
  .compact .identity { padding: 12px 44px 4px 12px }
  .compact .identity h3 { font-size: 21px }
  .compact .spec, .compact .quantity { display: inline; font-size: 12px; margin: 0 6px 0 0 }
  .compact .swatch, .compact .quantity svg { display: none }
  .compact .save { top: 4px; right: 5px }
  .compact .condition { grid-column: 2; padding: 0 10px 11px 12px; font-size: 11px; flex-direction: row }
  .compact .condition span + span { display: none }
  .choices { grid-template-columns: 1fr }
  .sheet, .extra, .no-pick { padding: 22px 20px }
  .sheet-head, #pager { padding: 0 18px }
  dialog { width: 100%; margin: auto 0 0; border-radius: 22px 22px 0 0; max-height: 92dvh; padding-bottom: env(safe-area-inset-bottom) }
  #detail .identity { padding: 28px 18px }
  #detail .still { min-height: 215px }
  #detail h3 { font-size: 30px }
  #detail .cuvee { font-size: 22px }
  #detail .condition { padding: 14px 20px; font-size: 13px }
}
@media (max-width: 480px) {
  .toolbar { grid-template-columns: minmax(0,1fr) 26px 44px }
  .toolbar h2 { grid-column: 1 }
  .views { grid-column: 2/4 }
  .search { grid-column: 1/3 }
  .sort { justify-self: end; width: 44px; padding: 0 }
  .sort .icon { left: 12px }
  .sort select { opacity: 0; width: 100%; padding: 0 }
  .sort:has(option:checked:not([value=priority])) { color: white; background: var(--wine) }
  .still { min-height: 190px }
  .identity { padding: 18px 15px }
  .identity h3 { font-size: 25px }
}
@media (max-width: 370px) {
  .brand { font-size: 22px }
  .mast nav { gap: 0 }
  .mast nav > button { min-width: 34px }
  .overview svg { display: none }
  .intro h1 { max-width: 100%; font-size: 36px }
}
@media print {
  .js, .interactive #wines .inspect, .interactive #wines .save, .panorama, .still { display: none !important }
  .cover, .intro em, .intro .eyebrow, .stats, .brand i { background: white; color: black }
  #wines, #wines .card, .interactive #wines .extra { display: block }
  #wines .card { break-inside: avoid; margin: 16px 0; animation: none }
}
`;
