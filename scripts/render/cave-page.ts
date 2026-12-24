import { ATELIER_CSS, brand, icon, SCENERY } from "./atelier.ts";
import { BOTTLES, stillLife, tint } from "./bottles.ts";
import { CAVE_CSS } from "./cave-page-assets.ts";
import { CAVE_CLIENT_JS } from "./cave-client.ts";
import {
  colorRank,
  isInStock,
  KNOWN_TAGS,
  NOTES_SEPARATOR,
  splitName,
  STATUS,
  STATUS_KEY,
  totalBottles,
} from "../lib/wines.ts";
import type { Wine } from "../lib/wines.ts";
import { esc, norm, plural } from "../lib/text.ts";

interface YearScale {
  min: number;
  max: number;
}

export interface CardLayout {
  scale: YearScale;
  year: number;
  index: number;
}

const stages = [
  ["urgent", "En priorité"],
  ["ready", "Prêtes à boire"],
  ["wait", "À garder"],
  ["neutral", "À préciser"],
] as const;

const description = (w: Wine, year: number): string => {
  switch (w.status) {
    case STATUS_KEY.URGENT: {
      return `Apogée dépassée de ${plural(year - Number(w.peakEnd), "an")}. À ouvrir en priorité.`;
    }
    case STATUS_KEY.THIS_YEAR: {
      return `Dernière année de la fenêtre de dégustation : ${year}.`;
    }
    case STATUS_KEY.READY: {
      return `À déguster dès maintenant et jusqu’en ${w.peakEnd}.`;
    }
    case STATUS_KEY.KEEP: {
      return `Encore ${plural(Number(w.peakStart) - year, "an")} avant le début de l’apogée.`;
    }
    case STATUS_KEY.INCOMPLETE: {
      return "Vérifie la quantité et les années de dégustation dans le tableur.";
    }
    case STATUS_KEY.EMPTY: {
      break;
    }
  }
  return "Il ne reste plus de bouteille de ce vin dans la cave.";
};

function years(w: Wine): string {
  if (w.peakEnd === null) return w.peakStart === null ? "" : `Dès ${w.peakStart}`;
  if (w.peakStart === null) return `Jusqu’en ${w.peakEnd}`;
  if (w.peakStart > w.peakEnd) return "Dates à vérifier";
  return `${w.peakStart} – ${w.peakEnd}`;
}

function timeline(w: Wine, { scale, year }: CardLayout): string {
  const { peakStart, peakEnd } = w;
  if (peakEnd === null || (peakStart !== null && peakStart > peakEnd)) return "";
  // The right boundary is exclusive. Never invent a start date for an end-only wine.
  const pos = (y: number) => `${(((y - scale.min) / (scale.max - scale.min)) * 100).toFixed(2)}%`;
  const band =
    peakStart === null
      ? `<i class="end-point" style="left:${pos(peakEnd + 0.5)}"></i>`
      : `<i style="left:${pos(peakStart)};right:calc(100% - ${pos(peakEnd + 1)})"></i>`;
  return `<div class="timeline" aria-hidden="true">
    <div>${band}<b style="left:${pos(year + 0.5)}"></b></div>
    <p><span>${scale.min}</span><span>Repère : ${year}</span><span>${scale.max - 1}</span></p>
  </div>`;
}

function details(w: Wine, layout: CardLayout): string {
  const tags = w.tags.map((t) => `<li data-tag="${esc(norm(t))}">${esc(t)}</li>`).join("");
  const notes = w.notes
    .split(NOTES_SEPARATOR)
    .map((note) => esc(note))
    .join("<br>");
  return `<div class="extra">
    <p>${description(w, layout.year)}</p>${timeline(w, layout)}
    ${tags ? `<h4>Accords mets-vins</h4><ul>${tags}</ul>` : ""}
    ${notes ? `<h4>Notes &amp; service</h4><p class="notes">${notes}</p>` : ""}
  </div>`;
}

export function renderCard(w: Wine, layout: CardLayout): string {
  const stock = isInStock(w);
  const { house, cuvee } = splitName(w.name);
  const { css, label } = STATUS[w.status];
  const search = norm([w.name, w.vintage ?? "", w.region, w.color, w.notes, ...w.tags].join(" "));
  const key = JSON.stringify([w.name, w.vintage, w.region, w.color]);
  const quantity = w.qty === null ? "Quantité inconnue" : plural(Math.max(0, w.qty), "bouteille");
  const name = esc(`${w.name} ${w.vintage ?? ""}`.trim());
  return `<article class="card ${css}" data-key="${esc(key)}" data-name="${esc(w.name)}"
    data-stock="${stock ? 1 : 0}" data-qty="${w.qty ?? ""}" data-stage="${css}"
    data-color="${esc(norm(w.color))}" data-search="${esc(search)}" data-vintage="${w.vintage ?? ""}"
    data-end="${w.peakEnd ?? ""}" style="--order:${Math.min(layout.index, 7)}"${stock ? "" : " hidden"}>
    ${stillLife(w.color)}
    <div class="identity">
      <p class="origin">${esc(w.region || "Région inconnue")}</p>
      <h3>${esc(house || w.name)}</h3>
      ${cuvee && house ? `<p class="cuvee">${esc(cuvee)}</p>` : ""}
      <p class="spec"><span class="swatch ${tint(w.color)}"></span>${esc(w.color || "Autre")}${w.vintage === null ? "" : ` · ${w.vintage}`}</p>
      <p class="quantity">${icon("bottle")}${quantity}</p>
    </div>
    <div class="condition"><span>${label}</span><span>${years(w)}</span></div>
    ${details(w, layout)}
    <span class="pick-flag" aria-label="À ouvrir en premier" role="img">${icon("star")}</span>
    <button class="inspect js" aria-label="Voir la fiche : ${name}" aria-haspopup="dialog"></button>
    <button class="save js" aria-label="Favori : ${name}" aria-pressed="false">${icon("heart")}</button>
  </article>`;
}

function bottleCount(stock: Wine[]): string {
  const known = totalBottles(stock);
  if (stock.every((w) => w.qty !== null)) return String(known);
  return known > 0 ? `${known} + ?` : "?";
}

function hero(stock: Wine[], year: number, title: string): string {
  const last = title.lastIndexOf(" ") + 1;
  const amount = stock.some((w) => w.qty === null)
    ? `${bottleCount(stock)} bouteilles`
    : plural(totalBottles(stock), "bouteille");
  const regions = new Set(stock.map((w) => norm(w.region)).filter(Boolean));
  return `<header class="cover">${SCENERY}
    <div class="wrap">
      <div class="mast">${brand("../")}
        <nav class="js" aria-label="Ma cave">
          <button data-open="calendar" aria-label="Apogées" aria-haspopup="dialog">${icon("chart")}<span>Apogées</span></button>
          <button id="favorites" aria-label="Favoris" aria-pressed="false">${icon("heart")}<span>Favoris</span><b hidden></b></button>
          <button id="find" aria-label="Rechercher">${icon("search")}</button>
        </nav>
      </div>
      <div class="intro">
        <p class="eyebrow">Inventaire · ${year}</p>
        <h1>${esc(title.slice(0, last))}<em>${esc(title.slice(last))}</em></h1>
        <p class="stats"><span>${amount}</span><span>${plural(stock.length, "référence")}</span>${regions.size > 0 ? `<span>${plural(regions.size, "région")}</span>` : ""}</p>
        <div class="actions js">
          <button class="cta" id="tonight" aria-haspopup="dialog">${icon("glass")}Que boire ce soir ?${icon("arrow")}</button>
          <button data-open="meals" aria-haspopup="dialog">${icon("plate")}Choisir un plat</button>
        </div>
      </div>
    </div>
  </header>`;
}

function overview(stock: Wine[]): string {
  return `<div class="overview js" role="group" aria-label="Filtrer par maturité, en bouteilles">
    ${stages
      .map(([stage, label]) => {
        const wines = stock.filter((w) => STATUS[w.status].css === stage);
        return `<button class="${stage}" data-stage="${stage}" aria-pressed="false"${wines.length > 0 ? "" : " disabled"}>
          ${icon(stage)}<strong>${bottleCount(wines)}</strong><span>${label}</span>
        </button>`;
      })
      .join("")}
  </div>`;
}

function filters(wines: Wine[], stock: Wine[]): string {
  const colors = new Map(wines.filter((w) => w.color).map((w) => [norm(w.color), w.color]));
  const buttons = [...colors]
    .toSorted(([a], [b]) => colorRank(a) - colorRank(b))
    .map(([key, label]) => {
      const count = bottleCount(stock.filter((w) => norm(w.color) === key));
      return `<button data-color="${esc(key)}" aria-pressed="false"><span class="swatch ${tint(label)}"></span>${esc(label)} <small>${count}</small></button>`;
    });
  return `<section class="controls js" aria-label="Parcourir les vins">
    <div class="toolbar">
      <h2>La collection</h2>
      <label class="search">${icon("search")}<input type="search" id="query" placeholder="Un vin, une région…" aria-label="Rechercher dans la cave" autocomplete="off"><kbd>/</kbd></label>
      <label class="sort">${icon("sort")}<select id="sort" aria-label="Trier les vins">
        <option value="priority">Par priorité</option><option value="name">Nom de A à Z</option>
        <option value="vintage">Millésime ancien</option><option value="qty">Quantité ↓</option>
      </select></label>
      <div class="views" role="group" aria-label="Affichage">
        <button aria-pressed="true" aria-label="Grille" data-view="grid">${icon("grid")}</button>
        <button aria-pressed="false" aria-label="Liste" data-view="list">${icon("list")}</button>
      </div>
    </div>
    <div class="filters">
      <div role="group" aria-label="Couleur, en bouteilles" class="colors">
        <button data-color="" aria-pressed="true">Toutes <small>${bottleCount(stock)}</small></button>${buttons.join("")}
      </div>
      <button class="dish" data-open="meals" aria-haspopup="dialog">${icon("plate")}Accords</button>
      <label class="toggle"><input type="checkbox" id="out">Afficher les épuisés</label>
    </div>
    <div class="summary">
      <span id="count" role="status" aria-live="polite"></span>
      <div id="active"></div>
      <button id="choose" aria-haspopup="dialog">${icon("star")} Que boire ce soir ?</button>
      <button class="reset">Tout effacer</button>
    </div>
  </section>`;
}

function meals(wines: Wine[]): string {
  const available = new Map(wines.flatMap((w) => w.tags).map((t) => [norm(t), t]));
  const tags = new Set([...KNOWN_TAGS.map((tag) => norm(tag)), ...available.keys()]);
  const rows = [...tags]
    .filter((key) => available.has(key))
    .map(
      (key) =>
        `<button data-dish="${esc(key)}" aria-pressed="false"><span>${esc(available.get(key) ?? key)}</span><b></b></button>`,
    );
  return `<div class="sheet"><p class="eyebrow">${icon("fork")} Accords mets-vins</p>
    <h2 id="meal-title">Quel plat ce soir ?</h2>
    <p>${rows.length > 0 ? "Nombre de vins pour chaque plat, selon les autres filtres." : "Ajoute des accords dans ton tableur pour les retrouver ici."}</p>
    <div class="choices"><button data-dish="" aria-pressed="true"><span>Tous les plats</span><b></b></button>${rows.join("")}</div>
  </div>`;
}

function calendar(stock: Wine[], year: number): string {
  const groups = new Map<number, number>();
  for (const w of stock) {
    if (w.peakEnd !== null && w.status !== STATUS_KEY.INCOMPLETE) {
      groups.set(w.peakEnd, (groups.get(w.peakEnd) ?? 0) + (w.qty ?? 0));
    }
  }
  const max = Math.max(1, ...groups.values());
  const bars = [...groups]
    .toSorted(([a], [b]) => a - b)
    .map(([end, qty]) => {
      const group = end <= year ? "urgent" : "wait";
      return `<button data-year="${end}" class="${group}">
          <span>${end}</span><i style="--fill:${(qty / max) * 100}%"></i><b>${qty}</b>
        </button>`;
    });
  return `<div class="sheet"><p class="eyebrow">${icon("chart")} Apogées</p>
    <h2 id="calendar-title">Le calendrier de garde</h2>
    <p>${bars.length > 0 ? "Bouteilles en stock par dernière année d’apogée connue. Choisis une année pour voir les vins concernés à la place des filtres actuels." : "Aucune date de fin d’apogée exploitable en stock."}</p>
    <div class="bars">${bars.join("")}</div>
  </div>`;
}

const close = `<button class="close" aria-label="Fermer" autofocus>${icon("close")}</button>`;

function dialogs(wines: Wine[], stock: Wine[], year: number): string {
  return `<dialog id="meals" aria-labelledby="meal-title">${close}${meals(wines)}</dialog>
  <dialog id="calendar" aria-labelledby="calendar-title">${close}${calendar(stock, year)}</dialog>
  <dialog id="tasting" aria-labelledby="tasting-title">
    <div class="sheet-head"><p class="eyebrow" id="tasting-title">Fiche du vin</p>${close}</div>
    <div id="detail" aria-live="polite"></div>
    <div id="pager">
      <button aria-label="Vin précédent" data-step="-1">${icon("arrow")}Précédent</button>
      <span></span><button aria-label="Vin suivant" data-step="1">Suivant${icon("arrow")}</button>
    </div>
  </dialog>`;
}

export function renderHtml(
  wines: Wine[],
  year: number,
  generatedAt: string,
  title = "Ma cave",
): string {
  const stock = wines.filter((w) => isInStock(w));
  const yearsShown = wines.flatMap((w) => [w.peakStart ?? year, w.peakEnd ?? year]);
  const scale = { min: Math.min(year, ...yearsShown), max: Math.max(year, ...yearsShown) + 1 };
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#1b0e1e">
<title>${esc(title || "Ma cave")} · Cave Vinum</title>
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='30' fill='%231b0e1e'/%3E%3Ctext x='32' y='41' text-anchor='middle' font-family='Georgia,serif' font-style='italic' font-size='24' fill='%23ffce9b'%3ECV%3C/text%3E%3C/svg%3E">
<style>${ATELIER_CSS}${CAVE_CSS}</style>
</head>
<body>
${BOTTLES}${hero(stock, year, title || "Ma cave")}
<main class="wrap" id="collection" tabindex="-1">
  ${overview(stock)}${filters(wines, stock)}
  <section id="wines" aria-label="Vins">
    ${wines.map((w, index) => renderCard(w, { year, scale, index })).join("\n")}
  </section>
  <div id="empty"${stock.length > 0 ? " hidden" : ""}>
    ${icon("glass")}<h2>Aucun vin en stock</h2><p></p>
    <button class="cta js" id="recover">Voir toute la cave</button>
  </div>
</main>
${dialogs(wines, stock, year)}
<footer class="foot wrap">${brand("../")}<span>Mis à jour le ${esc(generatedAt)}</span><a href="#">Haut de page ↑</a></footer>
<script>${CAVE_CLIENT_JS}</script>
</body>
</html>
`;
}
