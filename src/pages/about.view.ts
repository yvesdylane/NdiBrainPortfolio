import { EXPERIENCE } from '../content/data.js';
import { QUICK_FACTS } from '../content/facts.js';
import { CONTACT } from '../content/ui.js';
import { html } from '../site/html.js';
import type { Lang, Localized } from '../site/i18n.js';
import { icon, renderPage, sectionHeading } from '../site/layout.js';
import { pageUrl, siteUrl } from '../site/seo.js';

export const ABOUT_TEXT: Localized<{
  title: string;
  description: string;
  label: string;
  line1: string;
  line2: string;
  statement: string;
  portrait: string;
  story: string[];
  visionLabel: string;
  vision: string;
  factsLabel: string;
  facts: [string, string][];
  cv: string;
  expIndex: string;
  expTitle: string;
  qaIndex: string;
  qaTitle: string;
}> = {
  en: {
    title: 'About Ndi Brain Webje (NDI BRIAN W.) — Graphic Designer in Yaoundé, Cameroon',
    description: 'Ndi Brain Webje, known as NDI BRIAN W., is a Cameroonian graphic designer, visual communicator and creative entrepreneur based in Yaoundé: his story, vision, experience and CV.',
    label: 'About',
    line1: 'Behind the',
    line2: 'creativity',
    statement: 'Great design should do more than attract attention. It should communicate clearly, build identity, solve problems and create lasting value.',
    portrait: 'Portrait of Ndi Brain Webje, graphic designer in Yaoundé, Cameroon',
    story: [
      'I am Ndi Brain Webje, professionally known as NDI BRIAN W., a Cameroonian graphic designer, visual communicator and creative entrepreneur.',
      'My creative journey began in 2019, driven by a growing passion for art, design and visual storytelling. Through self-learning, professional training and practical experience, I developed skills in graphic design, branding, institutional communication and digital creativity.',
      'My work has expanded beyond individual design projects into institutional collaborations, creative education, branding and commercial visual communication. I have worked with educational institutions, businesses, cultural organisations and individuals.',
      'Today, I continue to develop my expertise while pursuing further studies in Computer Graphics and Web Design at Yaoundé International Business School.',
    ],
    visionLabel: 'My vision',
    vision: 'To build a creative enterprise that connects design, advertising, technology, printing and innovation.',
    factsLabel: 'Facts',
    facts: [
      ['Based in', 'Yaoundé, Cameroon'],
      ['Since', '2019'],
      ['Now', 'Lead Graphic Designer, The ICT University'],
      ['Studying', 'Computer Graphics and Web Design, YIBS'],
    ],
    cv: 'Download my CV',
    expIndex: '01 — Experience',
    expTitle: 'Where the work happened',
    qaIndex: '02 — In short',
    qaTitle: 'Quick answers',
  },
  fr: {
    title: 'À propos de Ndi Brain Webje (NDI BRIAN W.) — Graphiste à Yaoundé, Cameroun',
    description: 'Ndi Brain Webje, dit NDI BRIAN W., est un graphiste, communicant visuel et entrepreneur créatif camerounais basé à Yaoundé : son histoire, sa vision, son parcours et son CV.',
    label: 'À propos',
    line1: 'Derrière la',
    line2: 'créativité',
    statement: 'Un bon design doit faire plus qu’attirer l’attention. Il doit communiquer clairement, bâtir une identité, résoudre des problèmes et créer une valeur durable.',
    portrait: 'Portrait de Ndi Brain Webje, graphiste à Yaoundé, Cameroun',
    story: [
      'Je suis Ndi Brain Webje, connu professionnellement sous le nom de NDI BRIAN W., graphiste, communicant visuel et entrepreneur créatif camerounais.',
      'Mon parcours créatif a commencé en 2019, porté par une passion grandissante pour l’art, le design et la narration visuelle. Par l’autoformation, la formation professionnelle et la pratique, j’ai développé mes compétences en design graphique, identité de marque, communication institutionnelle et création digitale.',
      'Mon travail s’est étendu au-delà des projets individuels : collaborations institutionnelles, formation créative, identité de marque et communication visuelle commerciale. J’ai travaillé avec des établissements d’enseignement, des entreprises, des organisations culturelles et des particuliers.',
      'Aujourd’hui, je continue de progresser tout en poursuivant des études en Infographie et Web Design à la Yaoundé International Business School.',
    ],
    visionLabel: 'Ma vision',
    vision: 'Bâtir une entreprise créative qui relie design, publicité, technologie, impression et innovation.',
    factsLabel: 'En bref',
    facts: [
      ['Basé à', 'Yaoundé, Cameroun'],
      ['Depuis', '2019'],
      ['Actuellement', 'Graphiste principal, The ICT University'],
      ['Études', 'Infographie et Web Design, YIBS'],
    ],
    cv: 'Télécharger mon CV',
    expIndex: '01 — Expérience',
    expTitle: 'Là où tout s’est fait',
    qaIndex: '02 — En bref',
    qaTitle: 'Réponses rapides',
  },
};

export function renderAbout(lang: Lang): string {
  const T = ABOUT_TEXT[lang];
  const body = html`
<section class="page-head about-head">
  <div class="wide split-7-5 align-end">
    <div>
      <p class="lbl in">${T.label}</p>
      <h1 class="display-page"><span class="ln"><span class="rise">${T.line1}</span></span><span class="ln"><span class="rise outline" style="animation-delay:.15s">${T.line2}</span></span></h1>
      <p class="statement in" style="animation-delay:.3s">${T.statement}</p>
    </div>
    <div class="portrait in" style="animation-delay:.2s">
      <img class="only-light" src="/img/portrait-light.jpg" alt="${T.portrait}">
      <img class="only-dark" src="/img/portrait-dark.jpg" alt="${T.portrait}">
    </div>
  </div>
</section>

<section class="band-bg sec-tight">
  <div class="wide split-7-5 align-start">
    <div class="bio rv">
      ${T.story.map((p, i) => html`<p class="${i === 0 ? 'bio-first' : ''}">${p}</p>`)}
      <div class="vision"><p class="lbl">${T.visionLabel}</p><p class="vision-text">${T.vision}</p></div>
    </div>
    <div class="rv">
      <h2 class="lbl">${T.factsLabel}</h2>
      <dl class="fact-rows">${T.facts.map(([k, v]) => html`<div class="row"><dt class="lbl">${k}</dt><dd>${v}</dd></div>`)}</dl>
      <a class="btn p lg cv-btn" href="${CONTACT.cv}" download>${T.cv} ${icon.down()}</a>
    </div>
  </div>
</section>

<section class="band-bga sec" aria-labelledby="exp-title">
  <div class="narrow">
    ${sectionHeading(T.expIndex, T.expTitle, undefined, 'exp-title')}
    <ol class="timeline">
      <li class="rail" aria-hidden="true"><span class="rv"></span></li>
      ${EXPERIENCE.map(
        (e) => html`<li class="rv">
          <p class="lbl">${e.when[lang]}</p>
          <h3>${e.role[lang]}</h3>
          <p class="org">${e.org}</p>
          <p class="muted">${e.text[lang]}</p>
        </li>`,
      )}
    </ol>
  </div>
</section>

<section class="band-bg sec" aria-labelledby="qa-title">
  <div class="narrow">
    ${sectionHeading(T.qaIndex, T.qaTitle, undefined, 'qa-title')}
    <dl class="qa">${QUICK_FACTS.map((f) => html`<div class="rv"><dt>${f.q[lang]}</dt><dd>${f.a[lang]}</dd></div>`)}</dl>
  </div>
</section>`;

  return renderPage({
    lang, title: T.title, description: T.description, active: 'about', body, contact: 'bg', path: '/about', ogType: 'profile',
    schema: [
      { '@type': 'ProfilePage', name: T.title, url: pageUrl('/about', lang), inLanguage: lang, mainEntity: { '@id': `${siteUrl()}/#person` } },
      {
        '@type': 'FAQPage',
        url: pageUrl('/about', lang),
        inLanguage: lang,
        mainEntity: QUICK_FACTS.map((f) => ({ '@type': 'Question', name: f.q[lang], acceptedAnswer: { '@type': 'Answer', text: f.a[lang] } })),
      },
    ],
  });
}
