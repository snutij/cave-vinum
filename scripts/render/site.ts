import type { SiteConfig } from "../lib/config.ts";
import { DEMO_SLUG } from "../lib/config.ts";
import { esc } from "../lib/text.ts";
import { ATELIER_CSS, brand, icon, SCENERY } from "./atelier.ts";

export const SHELL_CSS = `${ATELIER_CSS}
.intro { padding-block: clamp(55px, 6vw, 112px) }
.intro h1 { max-width: 12ch; margin-block: 22px }
.lead { color: #fff2e3; max-width: 46ch; line-height: 1.65; font-size: clamp(15px,1.22vw,18px) }
.actions a:not(.cta), .h-card a { display: inline-flex; gap: 10px; align-items: center; min-height: 44px; font-weight: 550; font-size: 14px }
.h-sec { margin-top: clamp(40px, 5.5vw, 88px) }
.h-sec h2 { font-size: clamp(35px, 3.8vw, 60px); margin-bottom: 28px }
.h-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,255px),1fr)); gap: 24px }
.h-card { padding: clamp(22px, 2.6vw, 40px); background: var(--card); border: 1px solid var(--line); border-radius: 15px }
.h-card h3 { font-size: clamp(27px,2.2vw,36px); margin-bottom: 14px }
.h-card p, details p { color: #665550; line-height: 1.7; max-width: 66ch }
.h-card a { margin-top: 18px; color: var(--wine) }
.h-card a:hover .icon { transform: translateX(4px) }
.h-num { display: block; font: italic 36px var(--display); margin-bottom: 26px; color: var(--wine) }
.h-sec:first-child .h-card { background: none; border-width: 1px 0 0; padding: 16px 20px 0 0; border-radius: 0 }
details { border-top: 1px solid var(--line) }
summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-block: 20px; font-weight: 550; list-style: none; font-size: 17px }
summary::-webkit-details-marker { display: none }
summary::after { content: '+'; font: 28px/1 var(--display); color: var(--wine); transition: transform .3s var(--ease) }
details[open] summary::after { transform: rotate(45deg) }
details p, table { margin: 0 0 24px; animation: arrive .35s var(--ease) }
table { border-collapse: collapse; font-size: 14px }
td { padding: 7px 16px 7px 0; border-bottom: 1px solid var(--line) }
.missing { min-height: 100vh; min-height: 100svh }
@media (max-width: 640px) {
  .intro { padding-block: 55px 34px }
  .intro .lead { max-width: 36ch }
  .panorama::after { background: linear-gradient(#1b0e1eb8,transparent 26%,#190e1dd9 73%,#1b0e1e),linear-gradient(90deg,#1b0e1ec9,transparent) }
  .h-num { font-size: 24px; margin-bottom: 14px }
  .h-sec h2 { margin-bottom: 20px }
}
`;

export function pageShell(title: string, body: string): string {
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#1b0e1e">
<title>${esc(title)}</title>
<style>${SHELL_CSS}</style>
</head>
<body>
${body}
</body>
</html>
`;
}

const link = (href: string, label: string): string =>
  href ? `<a href="${esc(href)}">${esc(label)}${icon("arrow")}</a>` : "";

/** Generic home page. It never lists or links to the configured caves. */
export function renderHome(site: SiteConfig, generatedAt: string): string {
  return pageShell(
    "Cave Vinum",
    `<header class="cover">${SCENERY}
  <div class="wrap">
    <div class="mast">${brand("./")}<nav>${link(site.repoUrl, "Code source")}</nav></div>
    <div class="intro">
      <p class="eyebrow">Carnet de cave</p>
      <h1>Chaque vin <em>a son heure.</em></h1>
      <p class="lead">Quelle bouteille ouvrir avec le dîner ? Retrouve tes vins par plat, par région ou par année de dégustation, à partir de ton tableur.</p>
      <div class="actions"><a class="cta" href="./${DEMO_SLUG}/">Explorer la démo ${icon("arrow")}</a>${link(site.templateUrl, "Créer mon tableur")}</div>
    </div>
  </div>
</header>
<main class="wrap">
<section class="h-sec">
  <h2>Du tableur <em>à la cave</em></h2>
  <div class="h-grid">
    <div class="h-card"><span class="h-num">01</span><h3>Remplis ton tableur</h3><p>Une ligne par vin et 4 informations obligatoires : le nom, la quantité, la couleur et l'année limite pour le boire. Des menus déroulants pour le reste.</p></div>
    <div class="h-card"><span class="h-num">02</span><h3>Publie-le</h3><p>Dans Google Sheets : Fichier › Partager › Publier sur le Web, onglet « Inventaire », format CSV. Le contenu publié est public : n’y mets rien de confidentiel.</p></div>
    <div class="h-card"><span class="h-num">03</span><h3>Consulte ta cave</h3><p>Ta page se met à jour toute seule : urgences, vins prêts, filtre par plat, recherche. Pensée pour le téléphone, même hors connexion.</p></div>
  </div>
</section>

<section class="h-sec">
  <h2>Mettre ma cave <em>en ligne</em></h2>
  <div class="h-grid">
    <div class="h-card"><h3>Le plus simple</h3><p>Crée ta copie du tableur, remplis-la et publie-la. Envoie ensuite le lien CSV à la personne qui héberge ce site : ta cave sera en ligne à son adresse, par exemple <b>…/ton-prenom/</b>.</p>${link(site.templateUrl, "Créer mon tableur")}</div>
    <div class="h-card"><h3>En autonomie</h3><p>Copie le dépôt (fork), connecte-le à un hébergeur statique comme Cloudflare Pages et suis le README.</p>${link(site.repoUrl, "Voir le dépôt")}</div>
  </div>
</section>

<section class="h-sec">
  <h2>Questions fréquentes</h2>
  <details><summary>Comment remplir « Boire avant » ?</summary>
    <p>C'est la dernière année où le vin sera à son meilleur. Sans indication du domaine ou du caviste, ajoute au millésime une durée de garde indicative :</p>
    <table>
      <tr><td>Bulles (brut sans année)</td><td>1 à 3 ans</td></tr>
      <tr><td>Rosé</td><td>1 à 2 ans</td></tr>
      <tr><td>Blanc sec léger</td><td>2 à 4 ans</td></tr>
      <tr><td>Blanc de garde (Bourgogne, Loire)</td><td>5 à 10 ans</td></tr>
      <tr><td>Rouge léger (Beaujolais, Loire)</td><td>3 à 6 ans</td></tr>
      <tr><td>Rouge de garde (Bordeaux, Rhône)</td><td>8 à 15 ans</td></tr>
      <tr><td>Liquoreux</td><td>10 ans et plus</td></tr>
    </table>
  </details>
  <details><summary>J'ai ouvert une bouteille, je fais quoi ?</summary><p>Baisse la quantité dans ton tableur. À 0, le vin passe en « Épuisé » et disparaît de la liste.</p></details>
  <details><summary>Quand ma page se met-elle à jour ?</summary><p>À chaque reconstruction du site, en général une fois par jour. Tes modifications apparaissent après la prochaine mise à jour réussie.</p></details>
  <details><summary>Qui peut voir ma cave ?</summary><p>Toute personne qui connaît son adresse. Les caves ne sont listées nulle part et ne sont pas indexées par les moteurs de recherche.</p></details>
  <details><summary>Combien d'accords mets-vins par vin ?</summary><p>La colonne Accords accepte plusieurs choix, mais 2 ou 3 suffisent : au-delà, le filtre par plat ne trie plus grand-chose.</p></details>
</section>

</main>
<footer class="foot wrap">${brand("./")}<span>Mis à jour le ${esc(generatedAt)}</span></footer>`,
  );
}

export function render404(): string {
  return pageShell(
    "Cave introuvable · Cave Vinum",
    `<main class="cover missing">${SCENERY}
  <div class="wrap">
    <div class="mast">${brand("/")}</div>
    <div class="intro">
      <p class="eyebrow">Erreur 404</p>
      <h1>Cave <em>introuvable</em></h1>
      <p class="lead">Vérifie l’adresse de ta cave, sans oublier la barre oblique finale (par exemple …/ton-prenom/).</p>
      <div class="actions"><a class="cta" href="/">Accueil ${icon("arrow")}</a>${link(`/${DEMO_SLUG}/`, "Voir la démo")}</div>
    </div>
  </div>
</main>`,
  );
}
