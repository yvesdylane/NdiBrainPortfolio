import { PROJECTS } from '../content/data.js';
import { UI } from '../content/ui.js';
import { html } from '../site/html.js';
import type { Lang, Localized } from '../site/i18n.js';
import { icon, lightbox, media, mediaViewer, renderPage } from '../site/layout.js';
import { shareImage, webImage } from '../content/images.js';
import { breadcrumbs, creativeWork } from '../site/seo.js';

const TEXT: Localized<{
  crumb: string;
  aside: string;
  details: string;
  facts: [string, string, string, string];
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
    facts: ['Client', 'Role', 'Years', 'Disciplines'],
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
    facts: ['Client', 'Rôle', 'Années', 'Disciplines'],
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
  <h1 id="project-title" class="cover-title"><span class="ln"><span class="rise">${p.title}</span></span></h1>
</section>

<section class="band-bg detail-body">
  <div class="wide split-4-8">
    <aside class="sidebar" aria-label="${T.aside}">
      <p class="lbl">${T.details}</p>
      <dl class="facts">${facts.map(([k, v]) => html`<div><dt class="lbl">${k}</dt><dd>${v}</dd></div>`)}</dl>
      <div class="sidebar-group"><p class="lbl">${T.delivered}</p><ul class="tags">${p.deliverables[lang].map((d) => html`<li class="tag">${d}</li>`)}</ul></div>
      <a class="btn p md" href="/work-with-me">${T.similar} ${icon.arrow(16)}</a>
    </aside>
    <div>
      <p class="overview in">${p.overview[lang]}</p>
      <p class="lead story in">${p.story[lang]}</p>
      <h2 class="lbl gallery-label">${T.gallery}</h2>
      <ul class="masonry two">${p.gallery.map(
        (m, i) => {
          const name = m.title ? `${p.title} — ${m.title[lang]}` : `${p.title} — ${T.image} ${i + 1}`;
          return html`<li><button type="button" class="tile rv" style="aspect-ratio:${m.ratio}" data-lb data-title="${name}" ${mediaViewer(m)} aria-label="${name}">${media(m, lang, '', { sizes: '(max-width: 560px) 100vw, 33vw' })}</button></li>`;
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
  const title = lang === 'fr' ? `${p.title} — Design graphique par Ndi Brain Webje, Yaoundé` : `${p.title} — Graphic Design by Ndi Brain Webje, Yaoundé`;
  const description = `${p.overview[lang]} ${lang === 'fr' ? 'Graphiste à Yaoundé, Cameroun.' : 'Graphic designer in Yaoundé, Cameroon.'}`;
  return renderPage({
    lang, title, description, active: 'work', body, contact: 'bga', path: `/work/${p.slug}`, ogType: 'article',
    image: share,
    schema: [
      creativeWork(lang, { type: 'CreativeWork', name: p.title, description: p.overview[lang], path: `/work/${p.slug}`, image: share, client: p.client,
        images: p.gallery.filter((m) => m.img).map((m) => ({ ...webImage(m.img!), caption: m.alt?.[lang] ?? p.title })),
        keywords: [...p.deliverables[lang], lang === 'fr' ? 'design graphique' : 'graphic design', 'Yaoundé', lang === 'fr' ? 'Cameroun' : 'Cameroon'] }),
      breadcrumbs(lang, [{ name: lang === 'fr' ? 'Accueil' : 'Home', path: '/' }, { name: T.crumb, path: '/work' }, { name: p.title, path: `/work/${p.slug}` }]),
    ],
  });
}
