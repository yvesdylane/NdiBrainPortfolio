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
  vision: string[];
  factsLabel: string;
  facts: [string, string][];
  cv: string;
  expIndex: string;
  expTitle: string;
  qaIndex: string;
  qaTitle: string;
  levelsIndex: string;
  levelsTitle: string;
  levels: { name: string; items: string }[];
}> = {
  en: {
    title: 'About Ndi Brain Webje (NDI BRIAN W.) — Graphic Designer in Yaoundé, Cameroon',
    description: 'Ndi Brain Webje, known as NDI BRIAN W., is a Cameroonian graphic designer, visual communicator and creative entrepreneur based in Yaoundé: his story, vision, experience and CV.',
    label: 'About Ndi Brain Webje',
    line1: 'Behind the creativity.',
    line2: 'Beyond the design.',
    statement: 'Great design should do more than attract attention. It should communicate clearly, build identity, solve problems and create lasting value.',
    portrait: 'Portrait of Ndi Brain Webje, graphic designer in Yaoundé, Cameroon',
    story: [
      'I am Ndi Brain Webje, professionally known as NDI BRIAN W. — a Cameroonian graphic designer, visual communicator and creative entrepreneur with a passion for turning ideas into meaningful visual experiences.',
      'My creative journey began in 2019, during a period when I started exploring graphic design and discovering the power of visual communication. What began as curiosity gradually developed into a professional journey built through self-learning, practical experience, professional training and a continuous desire to improve.',
      'Over the years, my work has grown beyond designing individual graphics. I have contributed to institutional communication, brand development, cultural event identities, editorial publications, digital campaigns and commercial creative projects.',
      'I currently serve as Lead Graphic Designer at The ICT University, where I contribute to institutional branding, publications, promotional campaigns and event communication. I have also worked with businesses, educational institutions, cultural organisations and creative individuals, translating their ideas into visual solutions.',
      'Beyond client projects, I am passionate about creative education and mentorship. Through YAJE Academy, I created and led a Graphic Design Fellowship aimed at helping emerging designers develop practical skills and a stronger understanding of the creative industry.',
      'I am also pursuing further studies in Computer Graphics and Web Design at Yaoundé International Business School, expanding my knowledge of digital creativity and technology.',
    ],
    visionLabel: 'My vision',
    vision: [
      'I believe creativity should go beyond aesthetics. It should communicate, connect people, solve problems and create value.',
      'My long-term vision is to build a creative enterprise that connects design, advertising, technology, printing and innovation — creating opportunities for ideas to grow into meaningful solutions.',
    ],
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
    qaIndex: '03 — In short',
    qaTitle: 'Quick answers',
    levelsIndex: '02 — Practice',
    levelsTitle: 'What I do, and how deeply',
    levels: [
      { name: 'Established practice', items: 'Graphic design, branding, institutional communication, editorial design and commercial visual communication.' },
      { name: 'Additional creative practice', items: 'Photography, digital content and event documentation.' },
      { name: 'Developing direction', items: 'Web design, technology and broader creative production.' },
    ],
  },
  fr: {
    title: 'À propos de Ndi Brain Webje (NDI BRIAN W.) — Graphiste à Yaoundé, Cameroun',
    description: 'Ndi Brain Webje, dit NDI BRIAN W., est un graphiste, communicant visuel et entrepreneur créatif camerounais basé à Yaoundé : son histoire, sa vision, son parcours et son CV.',
    label: 'À propos de Ndi Brain Webje',
    line1: 'Derrière la créativité.',
    line2: 'Au-delà du design.',
    statement: 'Un bon design doit faire plus qu’attirer l’attention. Il doit communiquer clairement, bâtir une identité, résoudre des problèmes et créer une valeur durable.',
    portrait: 'Portrait de Ndi Brain Webje, graphiste à Yaoundé, Cameroun',
    story: [
      'Je suis Ndi Brain Webje, connu professionnellement sous le nom de NDI BRIAN W. — graphiste, communicant visuel et entrepreneur créatif camerounais, passionné par l’art de transformer les idées en expériences visuelles qui ont du sens.',
      'Mon parcours créatif a commencé en 2019, lorsque j’ai commencé à explorer le design graphique et à découvrir la force de la communication visuelle. Ce qui n’était qu’une curiosité est peu à peu devenu un parcours professionnel, construit par l’autoformation, la pratique, la formation professionnelle et une envie constante de progresser.',
      'Au fil des années, mon travail a dépassé la simple création de visuels. J’ai contribué à la communication institutionnelle, au développement de marques, à l’identité d’événements culturels, à des publications éditoriales, à des campagnes digitales et à des projets créatifs commerciaux.',
      'Je suis actuellement graphiste principal à The ICT University, où je contribue à l’identité institutionnelle, aux publications, aux campagnes promotionnelles et à la communication des événements. J’ai aussi travaillé avec des entreprises, des établissements d’enseignement, des organisations culturelles et des créatifs, en traduisant leurs idées en solutions visuelles.',
      'Au-delà des projets clients, la formation créative et le mentorat me passionnent. Avec YAJE Academy, j’ai créé et dirigé une Graphic Design Fellowship pour aider les designers émergents à acquérir des compétences pratiques et une meilleure compréhension du secteur créatif.',
      'Je poursuis également des études en infographie et design web à la Yaoundé International Business School, pour approfondir ma connaissance de la création digitale et de la technologie.',
    ],
    visionLabel: 'Ma vision',
    vision: [
      'Je crois que la créativité doit aller au-delà de l’esthétique. Elle doit communiquer, rapprocher les gens, résoudre des problèmes et créer de la valeur.',
      'Ma vision à long terme est de bâtir une entreprise créative qui relie design, publicité, technologie, impression et innovation — et qui offre aux idées l’occasion de devenir des solutions qui comptent.',
    ],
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
    qaIndex: '03 — En bref',
    qaTitle: 'Réponses rapides',
    levelsIndex: '02 — Pratique',
    levelsTitle: 'Ce que je fais, et à quel niveau',
    levels: [
      { name: 'Pratique établie', items: 'Design graphique, identité de marque, communication institutionnelle, design éditorial et communication visuelle commerciale.' },
      { name: 'Pratique créative complémentaire', items: 'Photographie, contenu digital et documentation d’événements.' },
      { name: 'Orientation en développement', items: 'Design web, technologie et production créative au sens large.' },
    ],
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
      <div class="vision"><p class="lbl">${T.visionLabel}</p>${T.vision.map((v, i) => html`<p class="${i === 0 ? 'vision-text' : ''}">${v}</p>`)}<p class="slogan"><span class="hl">GOD IS THE GREATEST DESIGNER.</span></p></div>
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

<section class="band-bg sec" aria-labelledby="levels-title">
  <div class="narrow">
    ${sectionHeading(T.levelsIndex, T.levelsTitle, undefined, 'levels-title')}
    <dl class="qa levels">${T.levels.map((l) => html`<div class="rv"><dt>${l.name}</dt><dd>${l.items}</dd></div>`)}</dl>
  </div>
</section>

<section class="band-bga sec" aria-labelledby="qa-title">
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
