import { readFile } from "node:fs/promises";

// One read per build. Each static page carries the art in its own offline cache.
const landscape = await readFile(new URL("../../assets/coteaux.webp", import.meta.url));

const paths = {
  glass: "M6 3h12l1 6a7 7 0 1 1-14 0zM5 9c5-3 8 3 14 0m-7 7v5m-4 0h8",
  plate: "M2 18h20M4 15a8 8 0 0 1 16 0zM12 7V4m-2 0h4M8 12l1-1",
  chart: "M3 3v18h18M7 17v-5m5 5V5m5 12V9",
  heart: "M12 21C9 18 2 14 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-7 10-10 13Z",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12",
  sort: "M4 6h12M4 12h8M4 18h4m10-8v10m-3-3 3 3 3-3",
  close: "M5 5l14 14M19 5 5 19",
  arrow: "M3 12h18m-7-7 7 7-7 7",
  bottle: "M10 2h4v7c0 2 3 2 3 5v7H7v-7c0-3 3-3 3-5zM10 5h4M7 14h10M7 18h10",
  urgent: "M5 3h14M5 21h14M7 3v3q0 3 5 6-5 3-5 6v3M17 3v3q0 3-5 6 5 3 5 6v3M8 7h8M8 19l4-3 4 3",
  ready: "M3 17h18M6 14a6 6 0 0 1 12 0M6 21h12M12 2v2M4 6l2 2M1 13h2M20 6l-2 2m5 5h-2",
  wait: "M21 15A9 9 0 0 1 9 3a9.3 9.3 0 1 0 12 12ZM17 3v6m-3-3h6",
  neutral: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3h.01",
  fork: "M4 3v5a3 3 0 0 0 6 0V3M7 3v18M19 3q-5 3-5 11h5m0-11v18",
  star: "M12 1Q13 11 23 12 13 13 12 23 11 13 1 12 11 11 12 1Z",
};

export const icon = (name: keyof typeof paths): string =>
  `<svg class="icon i-${name}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;

const seal = `<svg class="seal" viewBox="0 0 44 48" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
  <path d="M3 44V22a19 19 0 0 1 38 0v22ZM3 27q12-6 38 11M3 31q13-4 33 13M3 36q10-3 22 8M3 40q6-1 12 4M41 26q-8-2-17 2m17 2-11 1m11 3-5 .5"/>
  <path d="M15 25a7 7 0 0 1 14 1m-7-11V8m-5 8-3-5m13 5 3-5M8 17l5 3m18 0 5-3"/>
</svg>`;

export const brand = (href: string): string =>
  `<a class="brand" href="${href}">${seal}<span>Cave <i>Vinum</i></span></a>`;

export const SCENERY = `<div class="panorama" aria-hidden="true"><div></div></div>`;

export const ATELIER_CSS = `
:root {
  color-scheme: light;
  --paper: #f8f5ef;
  --card: #fffdf9;
  --ink: #291a22;
  --wine: #74273a;
  --muted: #736660;
  --line: #dfd7cc;
  --apricot: #ffce9b;
  --display: 'Iowan Old Style', Baskerville, 'Times New Roman', serif;
  --gutter: clamp(18px, 5.6vw, 94px);
  --ease: cubic-bezier(.22, .8, .25, 1);
  background: var(--paper); color: var(--ink); scroll-behavior: smooth;
}
*, *::before, *::after { box-sizing: border-box }
body, h1, h2, h3, p, figure { margin: 0 }
body {
  font: 400 15px/1.5 -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; font-variant-numeric: tabular-nums; overflow-wrap: anywhere;
}
[hidden] { display: none !important }
::selection { background: #ffcd9d; color: #281420 }
a, button, input, select { font: inherit; color: inherit }
button, summary, select { cursor: pointer }
button { border: 0; padding: 0; background: transparent }
a { text-underline-offset: .23em }
button, a { -webkit-tap-highlight-color: transparent; touch-action: manipulation }
:focus-visible { outline: 3px solid #c35c2d; outline-offset: 4px }
.cover :focus-visible { outline-color: var(--apricot) }
.wrap { width: min(1280px, 100% - 2 * var(--gutter)); margin-inline: auto }
.icon { width: 19px; height: 19px; flex: none; vertical-align: middle }
.i-star { fill: currentColor; stroke: none }
.cover { color: #fff8e9; isolation: isolate; position: relative; background: #1b0e1e }
.panorama, .panorama div, .panorama::after { position: absolute; inset: 0 }
.panorama { overflow: hidden; z-index: -1 }
.panorama div {
  background: url(data:image/webp;base64,${landscape.toString("base64")}) 67% 33% / cover no-repeat;
  transform-origin: 70% 36%; animation: sundown 3.5s var(--ease) both;
}
.panorama::after {
  content: '';
  background: linear-gradient(#180c1ee8, #1b0a1900 36%),
    linear-gradient(90deg, #190e1c 0%, #190e1ce8 22%, #190e1c91 40%, transparent 66%);
}
.mast, .mast nav, .brand, .mast nav > *, .eyebrow, .actions, .cta { display: flex; align-items: center }
.mast { justify-content: space-between; border-bottom: 1px solid #fff0d93b; min-height: 76px; gap: 12px }
.brand { flex: none; gap: 11px; font: 30px/1 var(--display); letter-spacing: -.045em; text-decoration: none }
.brand i { color: var(--apricot) }
.seal { width: 36px; color: var(--apricot) }
.mast nav { gap: clamp(16px, 2.6vw, 44px) }
.mast nav > * { gap: 8px; min-height: 44px; text-decoration: none; font-size: 14px; font-weight: 500; transition: color .2s }
.mast nav > *:hover { color: var(--apricot) }
.intro { padding-block: clamp(32px, 3.4vw, 58px) clamp(38px, 4.2vw, 72px); max-width: 60% }
.intro > * { animation: arrive .7s var(--ease) backwards }
.eyebrow { gap: 11px; font-size: 11px; font-weight: 650; letter-spacing: .18em; text-transform: uppercase }
.intro .eyebrow { color: var(--apricot) }
.eyebrow::before { content: ''; width: 32px; border-top: 1px solid; opacity: .8 }
h1, h2, h3 { font-family: var(--display); font-weight: 400; line-height: 1.04; letter-spacing: -.04em }
.intro h1 { font-size: clamp(48px, 5.8vw, 94px); margin: 15px 0; line-height: .98; text-wrap: balance; animation-delay: .07s }
.intro em { color: #ffdab1; font-weight: 400 }
.intro p:not(.eyebrow) { animation-delay: .14s }
.actions { flex-wrap: wrap; gap: 16px 28px; margin-top: 28px; animation-delay: .2s }
.cta {
  display: inline-flex; gap: 12px; justify-content: center; min-height: 47px;
  padding: 12px 22px; border-radius: 99px; text-decoration: none;
  color: #391620; background: var(--apricot); font-weight: 600; font-size: 14px;
  transition: background .22s, transform .32s var(--ease), box-shadow .32s;
}
.cta .i-arrow { margin-left: 6px; transition: transform .32s var(--ease) }
.cta:hover { transform: translateY(-2px); background: #ffdfb9; box-shadow: 0 6px 20px #2e182627 }
.cta:hover .i-arrow { transform: translateX(4px) }
.cta:active { transform: scale(.97) }
.foot { border-top: 1px solid var(--line); margin-top: 60px; padding-block: 28px 44px; color: var(--muted); font-size: 13px; display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap }
.foot .brand { color: var(--ink); font-size: 23px }
.foot .brand i, .foot .seal { color: var(--wine) }
.foot .seal { width: 27px }
@keyframes sundown { from { transform: scale(1.055); filter: saturate(.76) } }
@keyframes arrive { from { opacity: 0; transform: translateY(12px) } }
@media (min-width: 1800px) {
  .panorama div { background-size: 1800px auto; background-position: center 33%; mask-image: linear-gradient(90deg, transparent calc(50% - 900px), black calc(50% - 600px), black calc(50% + 660px), transparent calc(50% + 900px)) }
}
@media (max-width: 820px) {
  .intro { max-width: 68% }
  .panorama div { background-position: 59% 35% }
  .mast { min-height: 67px }
  .brand { font-size: 25px; gap: 8px }
  .seal { width: 30px }
}
@media (max-width: 640px) {
  .mast { min-height: 60px }
  .mast nav { gap: 4px }
  .mast nav > * { min-width: 40px; justify-content: center; font-size: 13px }
  .panorama div { background-position: 61% 48%; background-size: auto max(100%, 405px) }
  .panorama::after { background: linear-gradient(#190d20df, transparent 33%, #180c1a66 55%, #170b1af0 96%), linear-gradient(90deg,#180e1cbd,#180e1c75 52%,transparent 87%) }
  .intro { max-width: none; padding-block: 40px 30px }
  .intro h1 { font-size: clamp(39px, 10.7vw, 60px); max-width: 86%; margin: 14px 0 }
  .intro .eyebrow { font-size: 10px }
  .actions { gap: 12px 20px; margin-top: 22px }
  .foot { margin-top: 36px; padding-block: 24px }
}
@media (prefers-reduced-motion: reduce) {
  :root { scroll-behavior: auto }
  *, *::before, *::after, dialog::backdrop { animation: none !important; transition: none !important }
}
`;
