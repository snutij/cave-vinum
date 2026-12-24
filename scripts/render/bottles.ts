import { dotColor } from "../lib/wines.ts";
import { norm } from "../lib/text.ts";

export const tint = (color: string): string =>
  norm(color) === "bulles" ? "bulles" : dotColor(color);

// Paths share the neck and baseline so every bottle can wear the same set of labels.
const shapes = {
  rouge: "M23 9H37L39 67C39 82 55 77 55 98V231Q55 239 30 239T5 231V98C5 77 21 82 21 67Z",
  blanc: "M23 9H37L39 70C39 94 55 95 55 123V231Q55 239 30 239T5 231V123C5 95 21 94 21 70Z",
  rose: "M23 9H37L38 56C38 91 55 88 55 119L52 231Q52 239 30 239T8 231L5 119C5 88 22 91 22 56Z",
  bulles: "M22 8H38L40 58C42 92 58 98 58 135V231Q58 239 30 239T2 231V135C2 98 18 92 20 58Z",
  other: "M23 9H37L39 67Q39 78 46 82T55 105V231Q55 239 30 239T5 231V105Q5 86 14 82T21 67Z",
};

const palette = {
  rouge: ["#26171c", "#8a1731", "#fff1d4", "#7e3334"],
  blanc: ["#999434", "#ceb98e", "#fffbde", "#625421"],
  rose: ["#ff9c6c", "#f3d0b3", "#fff1da", "#ad4534"],
  bulles: ["#263921", "#ce993e", "#302b29", "#ffdf98"],
  other: ["#41472f", "#363432", "#f5edd6", "#3b4233"],
};

function bottle(type: keyof typeof shapes): string {
  const [glass, foil, paper, ink] = palette[type];
  const neck = type === "bulles" ? "M20 3H40L42 68L30 80L18 68Z" : "M22 3H38L39 47Q30 49 21 47Z";
  return `<g id="glass-${type}">
    <path d="${shapes[type]}" fill="${glass}"/>
    <path d="${shapes[type]}" fill="url(#reflections)"/>
    <path d="M15 122Q14 103 22 87L18 107L18 121Z" fill="#fff" opacity=".23"/>
    <path d="M12 229Q30 219 48 229L48 233Q30 237 12 233Z" opacity=".52"/>
    <path d="${neck}" fill="${foil}"/><path d="${neck}" fill="url(#metal)"/>
    <rect x="20" y="2" width="20" height="11" rx="2" fill="${foil}"/>
    <rect x="20" y="2" width="20" height="11" rx="2" fill="url(#metal)"/>
    <path d="M21 12H39M22 38H38M22 41H38" stroke="#ffdd98" stroke-width="1.2"/>
    <path d="M7 128Q30 132 53 128L52 206Q30 210 8 206Z" fill="${paper}"/>
    <g fill="none" stroke="${ink}" stroke-width=".6">
      <path d="M10 132Q30 135 50 132V202Q30 205 10 202Z"/>
      <circle cx="30" cy="154" r="14"/><circle cx="30" cy="154" r="12"/>
      <path d="M18 155Q30 150 39 161M19 158Q29 155 36 164M22 162Q28 160 32 166M33 156Q36 153 42 154M37 158L41 157"/>
      <path d="M25 153a5 5 0 0 1 10 0M30 146v-3m-5 4-2-2m12 2 2-2M16 173H44M20 193H40M24 196H36"/>
    </g>
    <text x="30" y="187" fill="${ink}" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-style="italic">CV</text>
    <path d="M7 128Q30 132 53 128L52 206Q30 210 8 206Z" fill="url(#paper)"/>
  </g>`;
}

/** Define the five illustrations once, even for cellars with thousands of references. */
export const BOTTLES = `<svg aria-hidden="true" width="0" height="0" style="position:absolute">
  <defs>
    <linearGradient id="reflections">
      <stop stop-opacity=".86"/><stop offset=".08" stop-opacity=".16"/>
      <stop offset=".1" stop-color="#fff" stop-opacity=".36"/>
      <stop offset=".16" stop-color="#fff" stop-opacity=".07"/>
      <stop offset=".23" stop-color="#fff" stop-opacity=".28"/>
      <stop offset=".27" stop-color="#fff" stop-opacity=".08"/>
      <stop offset=".36" stop-opacity="0"/><stop offset=".77" stop-opacity=".8"/>
      <stop offset=".89" stop-color="#ffd890" stop-opacity=".14"/>
      <stop offset=".93" stop-opacity=".32"/><stop offset="1" stop-opacity=".85"/>
    </linearGradient>
    <linearGradient id="metal">
      <stop stop-opacity=".65"/><stop offset=".28" stop-color="#fff" stop-opacity=".5"/>
      <stop offset=".55" stop-opacity=".15"/><stop offset=".8" stop-opacity=".52"/>
      <stop offset="1" stop-color="#fff" stop-opacity=".08"/>
    </linearGradient>
    <linearGradient id="paper">
      <stop stop-opacity=".22"/><stop offset=".25" stop-color="#fff" stop-opacity=".19"/>
      <stop offset=".46" stop-opacity="0"/><stop offset=".97" stop-opacity=".26"/>
    </linearGradient>
    ${bottle("rouge")}${bottle("blanc")}${bottle("rose")}${bottle("bulles")}${bottle("other")}
  </defs>
</svg>`;

export const stillLife = (color: string): string =>
  `<div class="still ${tint(color)}" aria-hidden="true"><svg viewBox="0 0 60 240"><use href="#glass-${tint(color)}"/></svg></div>`;
