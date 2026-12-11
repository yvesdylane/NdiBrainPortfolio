import { PROJECTS } from '../content/data.js';
import { UI } from '../content/ui.js';
import { html, type SafeHtml } from '../site/html.js';
import type { Lang, Localized } from '../site/i18n.js';
import { icon, lightbox, media, mediaViewer, renderPage } from '../site/layout.js';
import { shareImage, webImage } from '../content/images.js';
import { breadcrumbs, creativeWork } from '../site/seo.js';

const TEXT: Localized<{
  crumb: string;
  aside: string;
  details: string;
  facts: [string, string, string, string];
  parts: { overview: string; challenge: string; role: string; approach: string; deliverables: string; outcome: string };
  delivered: string;
  similar: string;
  gallery: string;
  image: string;
  next: string;
  all: string;
}> = {
  en: {
    crumb: 'Work',
    aside: 'About the project',
    details: 'Details',
    facts: ['Client', 'Role', 'Years', 'Focus'],
    parts: { overview: 'Project overview', challenge: 'Challenge', role: 'My role', approach: 'Creative approach', deliverables: 'Deliverables', outcome: 'Outcome' },
    delivered: 'What I delivered',
    similar: 'Start a similar project',
    gallery: 'Gallery',
    image: 'Image',
    next: 'Next project',
    all: 'All work',
  },
  fr: {
    crumb: 'Réalisations',
    aside: 'À propos du projet',
    details: 'Détails',
    facts: ['Client', 'Rôle', 'Années', 'Axe'],
    parts: { overview: 'Le projet', challenge: 'Le défi', role: 'Mon rôle', approach: 'Approche créative', deliverables: 'Livrables', outcome: 'Résultat' },
    delivered: 'Ce que j’ai réalisé',
    similar: 'Lancer un projet similaire',
    gallery: 'Galerie',
    image: 'Image',
    next: 'Projet suivant',
    all: 'Toutes les réalisations',
  },
};

/** The project page, or `undefined` when no project has this slug. */
export function renderProject(lang: Lang, slug: string): string | undefined {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return undefined;
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const T = TEXT[lang];
  const ui = UI[lang];
  /** "CICFEST UK 2026 — Event Branding & Visual Campaign" (a single year only). */
  const fullTitle = `${p.title}${/^\d{4}$/.test(p.year) ? ` ${p.year}` : ''} — ${p.disciplines[lang]}`;
  const parts: [string, SafeHtml | string | undefined][] = [
    [T.parts.overview, p.overview[lang]],
    [T.parts.challenge, p.challenge?.[lang]],
    [T.parts.role, p.role[lang]],
    [T.parts.approach, p.approach?.[lang]],
    [T.parts.deliverables, html`<ul class="tags">${p.deliverables[lang].map((d) => html`<li class="tag">${d}</li>`)}</ul>`],
    [T.parts.outcome, p.outcome?.[lang]],
  ];
  const facts: [string, string][] = [
    [T.facts[0], p.client],
    [T.facts[1], p.role[lang]],
    [T.facts[2], p.years[lang]],
    [T.facts[3], p.disciplines[lang]],
  ];

  const body = html`
<section class="cover" aria-labelledby="project-title">
  ${media(p.cover, lang, '', { eager: true, sizes: '100vw' })}<div class="shade cover-shade"></div>
  <nav class="lbl crumb" aria-label="Breadcrumb"><a href="/work">${T.crumb}</a> / <span aria-current="page">${p.title}</span></nav>
  ${p.year ? html`<span class="lbl cover-year">${p.year}</span>` : ''}
  <h1 id="project-title" class="cover-title"><span class="ln"><span class="rise">${p.title}</span></span><span class="sr-only"> — ${p.disciplines[lang]}</span></h1>
  <p class="cover-sub lbl in" style="animation-delay:.3s">${p.disciplines[lang]}</p>
</section>

<section class="band-bg detail-body">
  <div class="wide split-4-8">
    <aside class="sidebar" aria-label="${T.aside}">
      <p class="lbl">${T.details}</p>
      <dl class="facts">${facts.map(([k, v]) => html`<div><dt class="lbl">${k}</dt><dd>${v}</dd></div>`)}</dl>
      <a class="btn p md" href="/work-with-me">${T.similar} ${icon.arrow(16)}</a>
    </aside>
    <div>
      <div class="case">${parts.filter(([, v]) => v).map(
        ([k, v], i) => html`<section class="case-part rv"><h2 class="lbl">${k}</h2>${typeof v === 'string' ? html`<p class="${i === 0 ? 'overview' : 'lead'}">${v}</p>` : v}</section>`,
      )}</div>
      <h2 class="lbl gallery-label">${T.gallery}</h2>
      <ul class="masonry two">${p.gallery.map(
        (m, i) => {
          const name = m.title ? `${p.title} — ${m.title[lang]}` : `${p.title} — ${T.image} ${i + 1}`;
          return html`<li><button type="button" class="tile rv" style="aspect-ratio:${m.ratio}" data-lb data-title="${name}" ${mediaViewer(m)} aria-label="${name}">${media(m, lang, '', { sizes: '(max-width: 900px) 50vw, 33vw' })}</button></li>`;
        },
      )}</ul>
    </div>
  </div>
</section>

<section class="band-bg next-sec" aria-labelledby="next-title">
  <div class="wide">
    <div class="next-head"><h2 id="next-title" class="lbl">${T.next}</h2><a href="/work">${T.all} →</a></div>
    <a class="tile next-tile" href="/work/${next.slug}">
      ${media(next.cover, lang, '', { sizes: '100vw' })}<div class="shade"></div>
      ${next.year ? html`<span class="lbl tile-year">${next.year}</span>` : ''}
      <p class="next-name">${next.title}</p>
      <div class="det" aria-hidden="true"><p class="lbl">${next.disciplines[lang]}</p><p class="lbl accent">${ui.next} ↗</p></div>
    </a>
  </div>
</section>
${lightbox(lang, false)}`;

  const share = p.cover.img ? shareImage(p.cover.img) : p.cover.image;
  const title = `${fullTitle} | Ndi Brain Webje`;
  const description = `${p.overview[lang]} ${lang === 'fr' ? 'Graphiste à Yaoundé, Cameroun.' : 'Graphic designer in Yaoundé, Cameroon.'}`;
  return renderPage({
    lang, title, description, active: 'work', body, contact: 'bga', path: `/work/${p.slug}`, ogType: 'article',
    image: share,
    schema: [
      creativeWork(lang, { type: 'CreativeWork', name: fullTitle, description: p.overview[lang], path: `/work/${p.slug}`, image: share, client: p.client,
        images: p.gallery.filter((m) => m.img).map((m) => ({ ...webImage(m.img!), caption: m.alt?.[lang] ?? p.title })),
        keywords: [...p.deliverables[lang], lang === 'fr' ? 'design graphique' : 'graphic design', 'Yaoundé', lang === 'fr' ? 'Cameroun' : 'Cameroon'] }),
      breadcrumbs(lang, [{ name: lang === 'fr' ? 'Accueil' : 'Home', path: '/' }, { name: T.crumb, path: '/work' }, { name: p.title, path: `/work/${p.slug}` }]),
    ],
  });
}
