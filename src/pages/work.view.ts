import { CATEGORIES, PIECES, PROJECTS, type CategoryKey } from '../content/data.js';
import { CONTACT, UI } from '../content/ui.js';
import { html } from '../site/html.js';
import type { Lang, Localized } from '../site/i18n.js';
import { lightbox, media, mediaViewer, renderPage } from '../site/layout.js';
import { pageUrl } from '../site/seo.js';

const TEXT: Localized<{
  title: string;
  description: string;
  heading: string;
  intro: string;
  projectsIndex: string;
  projects: string;
  open: string;
  piecesIndex: string;
  pieces: string;
  more: string;
  all: string;
  filter: string;
  count: (n: number) => string;
  facts: [string, string, string, string];
  role: string;
}> = {
  en: {
    title: 'Graphic Design Portfolio — Branding, Print & Editorial | Ndi Brain Webje',
    description: 'Graphic design portfolio of Ndi Brain Webje, Yaoundé, Cameroon: brand identities, posters and flyers, event visuals, merch and social media design for CICFEST UK, The ICT University, BOLD Impact, CANMUA, Intellibra Pink Gala and more.',
    heading: 'Work',
    intro: 'Projects for institutions, festivals, academies and businesses — then every single piece, filterable, one click from full screen.',
    projectsIndex: '01 — Projects',
    projects: 'projects',
    open: 'View project',
    piecesIndex: '02 — Pieces',
    pieces: 'Every piece',
    more: 'More of his work on Pixieset',
    all: 'All',
    filter: 'Filter the pieces',
    count: (n) => `${n} ${n === 1 ? 'piece' : 'pieces'}`,
    facts: ['Client', 'Category', 'Role', 'Year'],
    role: 'Graphic designer',
  },
  fr: {
    title: 'Portfolio design graphique — identité, impression | Ndi Brain Webje',
    description: 'Portfolio de Ndi Brain Webje, graphiste à Yaoundé, Cameroun : identités visuelles, affiches et flyers, visuels d’événements, objets et réseaux sociaux pour CICFEST UK, The ICT University, BOLD Impact, CANMUA, Intellibra Pink Gala et d’autres.',
    heading: 'Réalisations',
    intro: 'Des projets pour institutions, festivals, académies et entreprises — puis chaque pièce, filtrable, en plein écran d’un clic.',
    projectsIndex: '01 — Projets',
    projects: 'projets',
    open: 'Voir le projet',
    piecesIndex: '02 — Pièces',
    pieces: 'Chaque pièce',
    more: 'Plus de travaux sur Pixieset',
    all: 'Tout',
    filter: 'Filtrer les pièces',
    count: (n) => `${n} ${n === 1 ? 'pièce' : 'pièces'}`,
    facts: ['Client', 'Catégorie', 'Rôle', 'Année'],
    role: 'Graphiste',
  },
};

function isCategory(value: string | undefined): value is CategoryKey {
  return CATEGORIES.some((c) => c.key === value);
}

export function renderWork(lang: Lang, category?: string): string {
  const T = TEXT[lang];
  const ui = UI[lang];
  const active: CategoryKey | 'all' = isCategory(category) ? category : 'all';
  const label = (key: CategoryKey) => CATEGORIES.find((c) => c.key === key)!.label[lang];
  const shown = PIECES.filter((p) => active === 'all' || p.category === active);
  const filters = [
    { key: 'all' as const, label: T.all, n: PIECES.length },
    ...CATEGORIES.map((c) => ({ key: c.key, label: c.label[lang], n: PIECES.filter((p) => p.category === c.key).length })).filter((c) => c.n > 0),
  ];

  const body = html`
<section class="page-head">
  <div class="wide">
    <p class="lbl in">${T.heading} · ${PROJECTS.length} ${T.projects}</p>
    <h1 class="display-page"><span class="ln"><span class="rise">${T.heading}</span></span></h1>
    <p class="lead in" style="animation-delay:.2s">${T.intro}</p>
  </div>
</section>

<section class="band-bg sec-tight" aria-labelledby="projects-title">
  <div class="wide">
    <h2 id="projects-title" class="lbl rv">${T.projectsIndex}</h2>
    <ul class="grid-2 project-cards">${PROJECTS.map(
      (p) => html`<li class="rv">
        <a class="tile project-card" href="/work/${p.slug}" aria-label="${p.title} — ${p.disciplines[lang]}">
          ${media(p.cover, lang, '', { sizes: '(max-width: 900px) 100vw, 50vw' })}<div class="shade"></div>
          ${p.year ? html`<span class="lbl tile-year">${p.year}</span>` : ''}
          <p class="card-name">${p.title}</p>
          <div class="det" aria-hidden="true"><p class="det-text">${p.blurb[lang]}</p><p class="lbl accent">${T.open} ↗</p></div>
        </a>
        <p class="lbl card-meta">${p.disciplines[lang]}</p>
      </li>`,
    )}</ul>
  </div>
</section>

<section class="band-bga sec" aria-labelledby="pieces-title" data-gallery>
  <div class="wider">
    <p class="lbl rv">${T.piecesIndex} · <span data-count aria-live="polite">${T.count(shown.length)}</span></p>
    <h2 id="pieces-title" class="display-xl pieces-title"><span class="ln"><span class="rise">${T.pieces}</span></span></h2>
    <nav class="filters" aria-label="${T.filter}">${filters.map(
      (f) => html`<a class="pill" href="${f.key === 'all' ? '/work#pieces-title' : `/work?category=${f.key}#pieces-title`}" data-filter="${f.key}" ${f.key === active ? html`aria-current="true"` : ''}>${f.label} · ${f.n}</a>`,
    )}</nav>
    <ul class="masonry" data-count-label="${T.count(0)}" data-count-one="${T.count(1)}">${PIECES.map((p) => {
      const cat = label(p.category);
      const hidden = active !== 'all' && p.category !== active;
      return html`<li data-cat="${p.category}" ${hidden ? html`hidden` : ''}>
        <button type="button" class="tile piece${p.img ? ' has-img' : ''}" style="aspect-ratio:${p.ratio}" data-lb
          data-slug="${p.slug}" data-title="${p.title[lang]}" data-cat-label="${cat}" ${mediaViewer(p)}
          data-facts="${JSON.stringify([[T.facts[0], p.client], [T.facts[1], cat], [T.facts[2], T.role], [T.facts[3], p.year]])}"
          aria-label="${[p.title[lang], cat, p.year].filter(Boolean).join(', ')}">
          ${media(p, lang, '', { sizes: '(max-width: 560px) 100vw, (max-width: 900px) 50vw, 25vw' })}<div class="shade"></div>
          ${p.year ? html`<span class="lbl tile-year">${p.year}</span>` : ''}
          <div class="tile-cap"><p class="piece-title">${p.title[lang]}</p><p class="lbl">${cat}</p></div>
          <div class="det" aria-hidden="true"><p class="piece-title">${p.title[lang]}</p><p class="lbl">${cat} · ${p.client}${p.year ? ` · ${p.year}` : ''}</p><p class="lbl accent">${ui.view} ↗</p></div>
        </button>
      </li>`;
    })}</ul>
    ${CONTACT.portfolio ? html`<p class="more-work rv"><a class="btn s lg" href="${CONTACT.portfolio}" target="_blank" rel="noopener me">${T.more} ↗</a></p>` : ''}
  </div>
</section>
${lightbox(lang, true)}`;

  return renderPage({
    lang, title: T.title, description: T.description, active: 'work', body, contact: 'bg', path: '/work',
    schema: [{
      '@type': 'CollectionPage', name: T.title, description: T.description, url: pageUrl('/work', lang), inLanguage: lang,
      hasPart: PROJECTS.map((p) => ({ '@type': 'CreativeWork', name: p.title, url: pageUrl(`/work/${p.slug}`, lang) })),
    }],
  });
}

