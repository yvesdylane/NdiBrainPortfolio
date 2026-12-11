import { VENTURES } from '../content/data.js';
import { html, type SafeHtml } from '../site/html.js';
import type { Lang, Localized } from '../site/i18n.js';
import { renderPage } from '../site/layout.js';
import { siteUrl } from '../site/seo.js';

const TEXT: Localized<{
  title: string;
  description: string;
  label: string;
  line1: string;
  line2: string;
  intro: string[];
  hubText: string;
  bannerAlt: string;
  fellowship: string;
  fellowshipText: string;
  future: string[];
  closing: string;
}> = {
  en: {
    title: 'B GRAPHFIX, YAJE Group & YAJE Academy | Ndi Brain Webje',
    description: 'The creative ecosystem built by Ndi Brain Webje in Cameroon: B GRAPHFIX (graphic design and branding), YAJE Group, YAJE Academy and its Graphic Design Fellowship, and future ventures like YAJE Print.',
    label: 'Creative ecosystem',
    line1: 'One vision.',
    line2: 'Many expressions.',
    intro: [
      'Beyond my individual creative practice, I am building an ecosystem of connected creative initiatives, each representing a different expression of my vision for design, education, technology and business.',
      'From commercial design and creative mentorship to future opportunities in printing, advertising and digital innovation, these initiatives are connected by one belief: creativity can become a foundation for meaningful enterprise.',
    ],
    hubText: 'The personal brand: the creative professional and the overall vision.',
    bannerAlt: 'B GRAPHFIX, the design brand of Ndi Brain Webje',
    fellowship: 'Graphic Design Fellowship',
    fellowshipText: 'Created and led by Ndi Brain Webje.',
    future: ['Printing', 'Advertising', 'Technology'],
    closing: 'Everything I build connects back to one vision.',
  },
  fr: {
    title: 'B GRAPHFIX, YAJE Group & YAJE Academy — Écosystème | Ndi Brain Webje',
    description: 'L’écosystème créatif bâti par Ndi Brain Webje au Cameroun : B GRAPHFIX (design graphique et identité de marque), YAJE Group, YAJE Academy et sa Graphic Design Fellowship, et des projets comme YAJE Print.',
    label: 'Écosystème créatif',
    line1: 'Une vision.',
    line2: 'Plusieurs expressions.',
    intro: [
      'Au-delà de ma pratique créative personnelle, je bâtis un écosystème d’initiatives créatives liées entre elles, chacune exprimant à sa manière ma vision du design, de la formation, de la technologie et de l’entreprise.',
      'Du design commercial et du mentorat créatif jusqu’aux perspectives dans l’impression, la publicité et l’innovation digitale, ces initiatives partagent une conviction : la créativité peut devenir le socle d’une entreprise qui a du sens.',
    ],
    hubText: 'La marque personnelle : le professionnel créatif et la vision d’ensemble.',
    bannerAlt: 'B GRAPHFIX, la marque de design de Ndi Brain Webje',
    fellowship: 'Graphic Design Fellowship',
    fellowshipText: 'Créée et dirigée par Ndi Brain Webje.',
    future: ['Impression', 'Publicité', 'Technologie'],
    closing: 'Tout ce que je construis revient à une seule vision.',
  },
};

export function renderEcosystem(lang: Lang): string {
  const T = TEXT[lang];
  const future = VENTURES[3];
  const n = (i: number) => String(i + 1).padStart(2, '0');

  const panel = (i: number, theme: string, media: SafeHtml) => {
    const v = VENTURES[i];
    return html`<article class="venture ${theme} rv" aria-labelledby="v${i}">
      <div class="venture-text">
        <div><p class="lbl">${n(i)} — ${v.status[lang]}</p><h2 id="v${i}" class="venture-name">${v.name}</h2></div>
        <p class="venture-body">${v.text[lang]}</p>
      </div>
      ${media}
    </article>`;
  };

  const body = html`
<section class="page-head eco-head">
  <div class="ring" aria-hidden="true"></div>
  <div class="wide">
    <p class="lbl in">${T.label}</p>
    <h1 class="display-page"><span class="ln"><span class="rise">${T.line1}</span></span><span class="ln"><span class="rise outline" style="animation-delay:.15s">${T.line2}</span></span></h1>
    ${T.intro.map((p, i) => html`<p class="lead in" style="animation-delay:${0.3 + i * 0.08}s">${p}</p>`)}
    <div class="hub in" style="animation-delay:.45s" aria-hidden="true">
      <div class="hub-core"><img src="/img/mark-dark.png" alt=""><span>NDI BRAIN WEBJE</span></div>
      <span class="hub-stem"></span>
    </div>
    <p class="hub-text lbl in" style="animation-delay:.5s">${T.hubText}</p>
    <ul class="hub-leaves">${VENTURES.map(
      (v, i) => html`<li class="rv"><span class="hub-stem short" aria-hidden="true"></span><a class="hub-leaf" href="#v${i}"><span class="lbl">${v.status[lang]}</span><span class="hub-name">${v.name}</span></a></li>`,
    )}</ul>
  </div>
</section>

<section class="band-bg ventures-sec">
  <div class="wide ventures">
    ${panel(0, 'dark', html`<div class="venture-media"><img src="/img/graphfix-banner.jpg" alt="${T.bannerAlt}" loading="lazy"></div>`)}
    ${panel(1, 'plain', html`<div class="venture-media plain-media" aria-hidden="true" data-mark="YAJE"></div>`)}
    ${panel(2, 'yellow', html`<div class="venture-media fellow"><p class="lbl">★ ${T.fellowship}</p><p>${T.fellowshipText}</p></div>`)}
    <article class="venture future rv" aria-labelledby="v3">
      <p class="lbl">${n(3)} — ${future.status[lang]}</p>
      <h2 id="v3" class="venture-name">${future.name}</h2>
      <p class="venture-body">${future.text[lang]}</p>
      <ul class="future-tags">${T.future.map((f) => html`<li class="lbl">${f}</li>`)}</ul>
    </article>
    <p class="closing rv">${T.closing}</p>
  </div>
</section>`;

  return renderPage({
    lang, title: T.title, description: T.description, active: 'eco', body, contact: 'bga', path: '/ecosystem',
    schema: VENTURES.filter((v) => !v.future).map((v) => ({ '@type': 'Organization', name: v.name, description: v.text[lang], founder: { '@id': `${siteUrl()}/#person` }, address: { '@type': 'PostalAddress', addressLocality: 'Yaoundé', addressCountry: 'CM' } })),
  });
}
