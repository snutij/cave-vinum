// Progressive enhancement: if dialogs are unavailable the full tasting notes stay in the page.
export const CAVE_CLIENT_JS = String.raw`(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const list = get('wines');
  const tasting = get('tasting');
  const query = get('query');
  const out = get('out');
  const favorites = get('favorites');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pressed = (button, value) => button.setAttribute('aria-pressed', String(value));
  const norm = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\(auto\)/g, '').trim();
  const plural = (n, word) => n + ' ' + word + (n > 1 ? 's' : '');
  const label = button => button.querySelector('span').textContent;
  const stages = all('.overview button');
  const colors = all('.colors button');
  const dishes = all('[data-dish]');
  const wines = all('.card', list).map(card => ({
    card, data: card.dataset, save: card.querySelector('.save'),
    tags: all('[data-tag]', card).map(tag => tag.dataset.tag),
  }));

  // The build order is the drinking priority. A visual sort must never change tonight's pick.
  const filters = { color: '', stage: '', dish: '', year: '', saved: false };
  const storageKey = 'vinum:favoris:' + location.pathname.replace(/index\.html$/, '');
  let saved = new Set();
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(stored)) saved = new Set(stored);
  } catch { /* Private browsing or invalid preferences: keep the session usable. */ }

  const sorts = {
    name: (a, b) => a.data.name.localeCompare(b.data.name, 'fr'),
    vintage: (a, b) => (Number(a.data.vintage) || Infinity) - (Number(b.data.vintage) || Infinity),
    qty: (a, b) => Number(b.data.qty) - Number(a.data.qty),
  };
  let ordered = wines;
  let visible = [];
  let choices = [];
  let deck = [];
  let current = 0;

  function order() {
    const compare = sorts[get('sort').value];
    ordered = compare ? [...wines].sort(compare) : wines;
    list.replaceChildren(...ordered.map(w => w.card));
  }

  // Animate only short moves in small collections. Large inventories skip layout reads.
  function rearrange(change) {
    if (motion.matches || !list.animate || visible.length > 60) return change();
    const before = visible.map(w => [w.card, w.card.getBoundingClientRect()]);
    change();
    const moves = before.map(([card, old]) => [card, old, card.getBoundingClientRect()]);
    for (const [card, old, next] of moves) {
      const x = old.left - next.left, y = old.top - next.top;
      if ((!x && !y) || Math.abs(y) > innerHeight || next.top > innerHeight) continue;
      card.animate([{ transform: 'translate(' + x + 'px,' + y + 'px)' }, { transform: 'none' }],
        { duration: 420, easing: 'cubic-bezier(.22,.8,.25,1)' });
    }
  }

  function activeFilters() {
    const active = get('active');
    active.replaceChildren();
    function chip(key, text) {
      const button = document.createElement('button');
      button.textContent = text + ' ×';
      button.setAttribute('aria-label', 'Retirer : ' + text);
      button.addEventListener('click', () => {
        filters[key] = key === 'saved' ? false : '';
        render();
        get('collection').focus({ preventScroll: true });
      });
      active.append(button);
    }
    if (filters.saved) chip('saved', 'Favoris');
    if (filters.year) chip('year', 'Fin d’apogée : ' + filters.year);
    if (filters.stage) chip('stage', label(stages.find(b => b.dataset.stage === filters.stage)));
    if (filters.dish) chip('dish', label(dishes.find(b => b.dataset.dish === filters.dish)));
    get('choose').hidden = !choices.length;
    get('count').parentNode.hidden = !out.checked && !query.value && !Object.values(filters).some(Boolean);
  }

  function render() {
    const terms = norm(query.value).split(/\s+/);
    const { color, stage, year, dish } = filters;
    const matching = wines.filter(({ data: d }) =>
      (out.checked || d.stock === '1') && (!color || d.color === color) &&
      (!stage || d.stage === stage) && (!filters.saved || saved.has(d.key)) &&
      (!year || (d.end === year && d.stage !== 'neutral' && d.stock === '1')) &&
      terms.every(term => d.search.includes(term)));
    const result = new Set(matching.filter(w => !dish || w.tags.includes(dish)));
    visible = ordered.filter(w => result.has(w));
    choices = [...result].filter(w => w.data.stage === 'urgent' || w.data.stage === 'ready');
    let qty = 0;
    let unknown = false;
    let hearts = 0;
    for (const w of wines) {
      const liked = saved.has(w.data.key);
      if (liked) hearts++;
      pressed(w.save, liked);
      w.card.hidden = !result.has(w);
      w.card.classList.toggle('pick', w === choices[0]);
      if (result.has(w)) {
        qty += Math.max(0, Number(w.data.qty));
        if (w.data.qty === '') unknown = true;
      }
    }
    const badge = favorites.querySelector('b');
    badge.textContent = hearts;
    badge.hidden = !hearts;
    pressed(favorites, filters.saved);
    favorites.setAttribute('aria-label', 'Favoris : ' + hearts);
    stages.forEach(b => pressed(b, b.dataset.stage === stage));
    colors.forEach(b => pressed(b, b.dataset.color === color));
    pressed(document.querySelector('.dish'), Boolean(dish));
    const totals = new Map();
    for (const w of matching) {
      for (const tag of new Set(w.tags)) totals.set(tag, (totals.get(tag) || 0) + 1);
    }
    dishes.forEach(b => {
      const key = b.dataset.dish;
      const count = key ? totals.get(key) || 0 : matching.length;
      b.querySelector('b').textContent = count;
      b.disabled = Boolean(key && !count && key !== dish);
      pressed(b, key === dish);
    });
    get('count').textContent = plural(visible.length, 'vin') + ' · ' + plural(qty, 'bouteille') + (unknown ? ' + ?' : '');
    activeFilters();
    const empty = get('empty');
    empty.hidden = visible.length > 0;
    if (!visible.length) {
      const noLikes = filters.saved && !hearts;
      empty.querySelector('h2').textContent = noLikes ? 'Pas encore de favori' : 'Aucun vin à afficher';
      empty.querySelector('p').textContent = noLikes ? 'Touche le cœur sur une fiche pour la retrouver ici, sur cet appareil.' : 'Essaie un autre critère ou affiche les vins épuisés.';
    }
  }

  function clearFilters() {
    Object.assign(filters, { color: '', stage: '', year: '', dish: '', saved: false });
    query.value = '';
    out.checked = false;
  }

  function collection() {
    render();
    get('collection').focus({ preventScroll: true });
    get('collection').scrollIntoView({ block: 'start' });
  }

  function reset() {
    clearFilters();
    if (!wines.some(w => w.data.stock === '1')) out.checked = true;
    collection();
  }

  function favorite(w) {
    if (saved.has(w.data.key)) saved.delete(w.data.key);
    else saved.add(w.data.key);
    try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch { /* Session only. */ }
    render();
    if (!tasting.open && w.card.hidden) get('collection').focus({ preventScroll: true });
  }

  function turn(step) {
    current = (current + step + deck.length) % deck.length;
    const w = deck[current];
    const copy = w.card.cloneNode(true);
    copy.hidden = false;
    copy.classList.remove('pick');
    if (w === choices[0]) get('tasting-title').textContent = 'À ouvrir en premier';
    else get('tasting-title').textContent = deck === choices ? 'Ce soir · Par priorité' : 'Fiche du vin';
    copy.querySelector('.inspect').remove();
    const save = copy.querySelector('.save');
    save.addEventListener('click', () => {
      favorite(w);
      pressed(save, saved.has(w.data.key));
    });
    all('[data-tag]', copy).forEach(t => t.classList.toggle('match', t.dataset.tag === filters.dish));
    get('detail').replaceChildren(copy);
    get('pager').hidden = deck.length < 2;
    get('pager').querySelector('span').textContent = (current + 1) + ' / ' + deck.length;
    tasting.scrollTop = 0;
    if (!motion.matches && copy.animate) {
      copy.animate([{ opacity: .25, transform: 'translateX(' + (step * 18) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
    }
  }

  function inspect(w) {
    deck = w ? visible : choices;
    current = w ? deck.indexOf(w) : 0;
    get('tasting-title').textContent = 'Ce soir';
    if (deck.length) turn(0);
    else {
      get('pager').hidden = true;
      const note = document.createElement('p');
      note.className = 'no-pick';
      note.textContent = 'Aucun vin à ouvrir dans cette sélection. Vérifie les filtres ou les dates de garde.';
      get('detail').replaceChildren(note);
    }
    tasting.showModal();
  }

  function search() {
    query.focus({ preventScroll: true });
    query.scrollIntoView({ block: 'center' });
  }

  function setup() {
    stages.forEach(b => b.addEventListener('click', () => {
      filters.stage = filters.stage === b.dataset.stage ? '' : b.dataset.stage;
      render();
    }));
    colors.forEach(b => b.addEventListener('click', () => {
      filters.color = b.dataset.color;
      render();
    }));
    dishes.forEach(b => b.addEventListener('click', () => {
      filters.dish = b.dataset.dish;
      get('meals').close();
      collection();
    }));
    all('[data-year]').forEach(b => b.addEventListener('click', () => {
      clearFilters();
      filters.year = b.dataset.year;
      get('calendar').close();
      collection();
    }));
    all('[data-view]').forEach(b => b.addEventListener('click', () => {
      rearrange(() => list.classList.toggle('compact', b.dataset.view === 'list'));
      all('[data-view]').forEach(el => pressed(el, el === b));
    }));
    all('[data-open]').forEach(b => b.addEventListener('click', () => get(b.dataset.open).showModal()));
    all('dialog').forEach(dialog => {
      dialog.querySelector('.close').addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', e => {
        if (e.target !== dialog) return;
        const box = dialog.getBoundingClientRect();
        if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
      });
    });
    all('[data-step]').forEach(b => b.addEventListener('click', () => turn(Number(b.dataset.step))));
    for (const w of wines) {
      w.save.addEventListener('click', () => favorite(w));
      w.card.querySelector('.inspect').addEventListener('click', () => inspect(w));
    }
    favorites.addEventListener('click', () => {
      filters.saved = !filters.saved;
      collection();
    });
    get('tonight').addEventListener('click', () => inspect());
    get('choose').addEventListener('click', () => inspect());
    get('find').addEventListener('click', search);
    let start;
    tasting.addEventListener('touchstart', e => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    }, { passive: true });
    tasting.addEventListener('touchend', e => {
      if (!start || deck.length < 2) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > Math.max(65, Math.abs(dy) * 2)) turn(dx < 0 ? 1 : -1);
      start = null;
    }, { passive: true });
    get('recover').addEventListener('click', reset);
    document.querySelector('.reset').addEventListener('click', () => { clearFilters(); collection(); });
    get('sort').addEventListener('change', () => rearrange(() => { order(); render(); }));
    out.addEventListener('change', render);
    query.addEventListener('input', render);
    document.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
      if (tasting.open && deck.length > 1 && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        turn(e.key === 'ArrowLeft' ? -1 : 1);
      }
      if (e.key === '/' && !document.querySelector('dialog[open]') && !e.target.matches('input,select,textarea')) {
        e.preventDefault();
        search();
      }
    });
    order();
    render();
    document.documentElement.classList.add('interactive');
  }

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  if (typeof tasting.showModal === 'function') setup();
})();`;
