import type { Localized } from '../site/i18n.js';

/**
 * The portfolio's content. To add work, add an entry here: pages, filters and
 * counts follow. `image` is a path under `public/` (e.g. '/img/work/poster.jpg');
 * until an image is supplied, `tone` paints a placeholder of the same shape.
 */

export type CategoryKey = 'brand' | 'edit' | 'event' | 'social' | 'print';

export const CATEGORIES: { key: CategoryKey; label: Localized }[] = [
  { key: 'brand', label: { en: 'Branding', fr: 'Identité' } },
  { key: 'edit', label: { en: 'Editorial', fr: 'Éditorial' } },
  { key: 'event', label: { en: 'Events', fr: 'Événements' } },
  { key: 'social', label: { en: 'Social media', fr: 'Réseaux sociaux' } },
  { key: 'print', label: { en: 'Print', fr: 'Impression' } },
];

export interface Media {
  /** width / height */
  ratio: number;
  tone: string;
  /** A managed work image id (`<client>/<slug>`), produced by `npm run images`. */
  img?: string;
  /** A plain file under public/ (small site images). */
  image?: string;
  alt?: Localized;
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  disciplines: Localized;
  blurb: Localized;
  client: string;
  role: Localized;
  years: Localized;
  deliverables: Localized<string[]>;
  overview: Localized;
  story: Localized;
  cover: Media;
  gallery: Media[];
}

const tone = (i: number) => TONES[i % TONES.length];
export const TONES = ['#C8A97A', '#8C7259', '#D9C6A5', '#6F6152', '#B58E5B', '#A39581', '#7C8A86', '#C48F6B', '#5E5A52', '#BFA27E', '#9C8466', '#D2B48C'];
const placeholderGallery = (seed: number): Media[] =>
  [1.33, 0.8, 1.5, 0.75, 1, 1.33].map((ratio, i) => ({ ratio, tone: tone(seed + i * 5) }));
const STORY_TODO: Localized = {
  en: '[Add the story of this project: the challenge, the idea and the result, in a few sentences.]',
  fr: '[Ajoutez l’histoire du projet : le défi, l’idée et le résultat, en quelques phrases.]',
};

export const PROJECTS: Project[] = [
  {
    slug: 'the-ict-university',
    title: 'The ICT University',
    year: '2024 —',
    disciplines: { en: 'Institutional · Editorial · Events', fr: 'Institutionnel · Éditorial · Événements' },
    blurb: {
      en: 'Institutional visual communication, publications, promotional campaigns and event branding.',
      fr: 'Communication visuelle institutionnelle, publications, campagnes promotionnelles et identité d’événements.',
    },
    client: 'The ICT University',
    role: { en: 'Graphic Designer / Lead Graphic Designer', fr: 'Graphiste / Graphiste principal' },
    years: { en: '2024 — Present', fr: '2024 — Aujourd’hui' },
    deliverables: {
      en: ['Institutional branding', 'Student handbooks', 'Magazines', 'Promotional designs', 'Event visuals'],
      fr: ['Identité institutionnelle', 'Guides étudiants', 'Magazines', 'Supports promotionnels', 'Visuels d’événements'],
    },
    overview: {
      en: 'As lead graphic designer, I shape how the university presents itself: its institutional branding, student handbooks, magazines, promotional designs and event visuals.',
      fr: 'En tant que graphiste principal, je façonne l’image de l’université : identité institutionnelle, guides étudiants, magazines, supports promotionnels et visuels d’événements.',
    },
    story: STORY_TODO,
    cover: { ratio: 16 / 10, tone: '#8C7259' },
    gallery: placeholderGallery(1),
  },
  {
    slug: 'cicfest-uk',
    title: 'CICFEST UK',
    year: '2023',
    disciplines: { en: 'Branding · Events', fr: 'Identité · Événements' },
    blurb: { en: 'Cultural festival branding and visual identity.', fr: 'Identité visuelle d’un festival culturel.' },
    client: 'Cameroon International Cultural Festival UK',
    role: { en: 'Branding and visual identity', fr: 'Identité de marque et visuelle' },
    years: { en: '2023', fr: '2023' },
    deliverables: { en: ['Festival identity', 'Event visuals', 'Social media'], fr: ['Identité du festival', 'Visuels d’événement', 'Réseaux sociaux'] },
    overview: {
      en: 'The visual identity of the Cameroon International Cultural Festival UK, carried across the festival’s print and digital communication.',
      fr: 'L’identité visuelle du Festival culturel international du Cameroun au Royaume-Uni, déclinée sur ses supports imprimés et numériques.',
    },
    story: STORY_TODO,
    cover: { ratio: 16 / 10, tone: '#C48F6B' },
    gallery: placeholderGallery(3),
  },
  {
    slug: 'ict4africa',
    title: 'ICT4Africa',
    year: '2024',
    disciplines: { en: 'Events · Digital campaigns', fr: 'Événements · Campagnes digitales' },
    blurb: { en: 'Conference and technology event communication.', fr: 'Communication de conférences et d’événements technologiques.' },
    client: 'ICT4Africa',
    role: { en: 'Media, Communications and Public Relations committee', fr: 'Comité médias, communication et relations publiques' },
    years: { en: '2024', fr: '2024' },
    deliverables: { en: ['Conference visuals', 'Digital campaigns', 'Media'], fr: ['Visuels de conférence', 'Campagnes digitales', 'Médias'] },
    overview: {
      en: 'Communication for a technology conference: visuals, campaigns and media as part of the communications committee.',
      fr: 'La communication d’une conférence technologique : visuels, campagnes et médias au sein du comité de communication.',
    },
    story: STORY_TODO,
    cover: { ratio: 16 / 10, tone: '#7C8A86' },
    gallery: placeholderGallery(5),
  },
  {
    slug: 'yaje-academy',
    title: 'YAJE Academy',
    year: '2023',
    disciplines: { en: 'Digital campaigns · Social media', fr: 'Campagnes digitales · Réseaux sociaux' },
    blurb: { en: 'Graphic Design Fellowship and creative education.', fr: 'Graphic Design Fellowship et formation créative.' },
    client: 'YAJE Academy',
    role: { en: 'Creator and lead, Graphic Design Fellowship', fr: 'Créateur et responsable, Graphic Design Fellowship' },
    years: { en: '2023', fr: '2023' },
    deliverables: { en: ['Fellowship campaign', 'Social media series', 'Training material'], fr: ['Campagne de la Fellowship', 'Série réseaux sociaux', 'Supports de formation'] },
    overview: {
      en: 'Campaigns and training for the Graphic Design Fellowship I created at YAJE Academy, to train and mentor emerging designers.',
      fr: 'Campagnes et formation pour la Graphic Design Fellowship que j’ai créée à YAJE Academy, pour former et accompagner de jeunes designers.',
    },
    story: STORY_TODO,
    cover: { ratio: 16 / 10, tone: '#B58E5B' },
    gallery: placeholderGallery(7),
  },
  {
    slug: 'b-graphfix',
    title: 'B GRAPHFIX',
    year: '2022 —',
    disciplines: { en: 'Branding · Commercial', fr: 'Identité · Commercial' },
    blurb: { en: 'Branding, commercial design and creative projects.', fr: 'Identité de marque, design commercial et projets créatifs.' },
    client: 'B GRAPHFIX',
    role: { en: 'Founder and designer', fr: 'Fondateur et designer' },
    years: { en: '2022 — Present', fr: '2022 — Aujourd’hui' },
    deliverables: { en: ['Brand system', 'Stationery', 'Commercial design'], fr: ['Système de marque', 'Papeterie', 'Design commercial'] },
    overview: {
      en: 'My creative design identity: graphic design, branding, visual communication and commercial creative solutions.',
      fr: 'Mon identité de design créatif : design graphique, identité de marque, communication visuelle et solutions créatives commerciales.',
    },
    story: STORY_TODO,
    cover: { ratio: 16 / 10, tone: '#141414', image: '/img/graphfix-banner.jpg', alt: { en: 'B GRAPHFIX banner', fr: 'Bannière B GRAPHFIX' } },
    gallery: placeholderGallery(9),
  },
  {
    slug: 'other-creative-projects',
    title: 'Other creative projects',
    year: '2025',
    disciplines: { en: 'Commercial · Social media', fr: 'Commercial · Réseaux sociaux' },
    blurb: { en: 'Selected client and commercial work.', fr: 'Une sélection de travaux pour des clients.' },
    client: 'Various clients',
    role: { en: 'Graphic designer', fr: 'Graphiste' },
    years: { en: '2019 — Present', fr: '2019 — Aujourd’hui' },
    deliverables: { en: ['Flyers and posters', 'Social media', 'Print'], fr: ['Flyers et affiches', 'Réseaux sociaux', 'Impression'] },
    overview: {
      en: 'A selection of commercial work for businesses and individuals: flyers, posters, social media and print.',
      fr: 'Une sélection de travaux commerciaux pour entreprises et particuliers : flyers, affiches, réseaux sociaux et impression.',
    },
    story: STORY_TODO,
    cover: { ratio: 16 / 10, tone: '#A39581' },
    gallery: placeholderGallery(11),
  },
];

export interface Piece extends Media {
  slug: string;
  title: Localized;
  category: CategoryKey;
  client: string;
  year: string;
}

const piece = (slug: string, en: string, fr: string, category: CategoryKey, client: string, year: string, ratio: number, i: number): Piece => ({
  slug, title: { en, fr }, category, client, year, ratio, tone: tone(i * 7),
});
export const PIECES: Piece[] = [
  piece('ict-student-handbook', 'The ICT University — Student Handbook', 'The ICT University — Guide étudiant', 'edit', 'The ICT University', '2024', 1.33, 0),
  piece('cicfest-identity', 'CICFEST UK — Festival identity', 'CICFEST UK — Identité du festival', 'brand', 'CICFEST UK', '2023', 0.8, 1),
  piece('ict4africa-backdrop', 'ICT4Africa — Conference backdrop', 'ICT4Africa — Backdrop de conférence', 'event', 'ICT4Africa', '2024', 1.6, 2),
  piece('yaje-fellowship', 'YAJE Academy — Fellowship campaign', 'YAJE Academy — Campagne Fellowship', 'social', 'YAJE Academy', '2023', 0.8, 3),
  piece('bgraphfix-brand', 'B GRAPHFIX — Brand system', 'B GRAPHFIX — Système de marque', 'brand', 'B GRAPHFIX', '2022', 1, 4),
  piece('ict-magazine', 'The ICT University — Magazine', 'The ICT University — Magazine', 'edit', 'The ICT University', '2025', 0.75, 5),
  piece('matriculation-stage', 'Matriculation — Stage graphics', 'Rentrée solennelle — Habillage de scène', 'event', 'YIBS & ISEST', '2025', 1.5, 6),
  piece('highupweb-flyers', 'HighUpWeb — Promo flyers', 'HighUpWeb — Flyers promotionnels', 'print', 'HighUpWeb', '2022', 0.75, 7),
  piece('yaje-social', 'YAJE — Social series', 'YAJE — Série réseaux sociaux', 'social', 'YAJE Academy', '2024', 1, 8),
  piece('rollups-banners', 'Roll-ups and banners', 'Roll-ups et bannières', 'print', 'Various clients', '2024', 0.75, 9),
  piece('ict-open-day', 'The ICT University — Open day', 'The ICT University — Journée portes ouvertes', 'event', 'The ICT University', '2025', 1.25, 10),
  piece('bgraphfix-stationery', 'B GRAPHFIX — Stationery', 'B GRAPHFIX — Papeterie', 'print', 'B GRAPHFIX', '2023', 1.4, 11),
];

export interface PhotoEvent {
  slug: string;
  title: Localized;
  year: string;
  place: string;
  date: Localized;
  role: Localized;
  moments: { key: string; label: Localized }[];
  summary: Localized;
  story: Localized<string[]>;
  credits: { role: Localized; name: string }[];
  albumUrl?: string;
  cover: Media;
  photos: (Media & { moment: string })[];
}

export const EVENTS: PhotoEvent[] = [
  {
    slug: 'yibs-isest-matriculation',
    title: { en: 'YIBS & ISEST Matriculation', fr: 'Rentrée solennelle YIBS & ISEST' },
    year: '2025',
    place: 'Yaoundé',
    date: { en: '[Add the date]', fr: '[Ajouter la date]' },
    role: { en: 'Photography team', fr: 'Équipe photo' },
    moments: [
      { key: 'mass', label: { en: 'Morning Mass', fr: 'Messe du matin' } },
      { key: 'ceremony', label: { en: 'Ceremony', fr: 'Cérémonie' } },
      { key: 'soiree', label: { en: 'Evening Soirée', fr: 'Soirée' } },
    ],
    summary: {
      en: 'From the morning Mass through the ceremony proper to the evening Soirée — indoor and outdoor coverage in one day.',
      fr: 'De la messe du matin à la cérémonie, jusqu’à la soirée — une couverture intérieure et extérieure en une journée.',
    },
    story: {
      en: [
        'I had the opportunity to be part of the photography team covering the YIBS & ISEST Matriculation Ceremony. The coverage began with the morning Mass, continued through the matriculation ceremony proper, and extended into the evening Soirée.',
        'Moving from indoor coverage to an outdoor event setting was a challenging but valuable learning experience. It pushed me to adapt to changing environments while remaining focused on capturing meaningful moments.',
      ],
      fr: [
        'J’ai eu l’opportunité de faire partie de l’équipe photo de la cérémonie de rentrée solennelle de YIBS & ISEST. La couverture a commencé par la messe du matin, s’est poursuivie avec la cérémonie et s’est prolongée jusqu’à la soirée.',
        'Passer d’une couverture en intérieur à un événement en extérieur a été un défi, mais une expérience précieuse. Elle m’a poussé à m’adapter tout en restant concentré sur les moments forts.',
      ],
    },
    credits: [
      { role: { en: 'Photography team', fr: 'Équipe photo' }, name: '[Team members]' },
      { role: { en: 'Organiser', fr: 'Organisateur' }, name: 'YIBS & ISEST' },
      { role: { en: 'Photographer', fr: 'Photographe' }, name: 'Ndi Brain Webje' },
    ],
    cover: { ratio: 21 / 9, tone: '#7C8A86' },
    photos: [0.75, 1.5, 1, 0.8, 1.33, 0.75, 1.5, 1, 0.8, 1.33, 0.75, 1.5, 1, 1.33, 0.8].map((ratio, i) => ({
      ratio,
      tone: tone(i * 5 + 2),
      moment: ['mass', 'ceremony', 'soiree'][i % 3],
    })),
  },
];

export interface Service {
  group: 'design' | 'photo';
  title: Localized;
  text: Localized;
  items: Localized<string[]>;
}

const svc = (group: Service['group'], en: [string, string, string[]], fr: [string, string, string[]]): Service => ({
  group,
  title: { en: en[0], fr: fr[0] },
  text: { en: en[1], fr: fr[1] },
  items: { en: en[2], fr: fr[2] },
});
export const SERVICES: Service[] = [
  svc('design',
    ['Branding & Visual Identity', 'Identities that give businesses and institutions a clear, memorable face.', ['Logo design', 'Brand identity systems', 'Corporate identity', 'Brand guidelines', 'Rebranding', 'Brand applications']],
    ['Identité de marque', 'Des identités qui donnent aux entreprises et institutions un visage clair et mémorable.', ['Création de logo', 'Systèmes d’identité', 'Identité d’entreprise', 'Chartes graphiques', 'Refonte de marque', 'Déclinaisons de marque']]),
  svc('design',
    ['Graphic & Commercial Design', 'Eye-catching commercial design that sells and communicates.', ['Flyers and posters', 'Advertising designs', 'Social media graphics', 'Promotional materials', 'Packaging design', 'Marketing collateral']],
    ['Design graphique & commercial', 'Un design commercial accrocheur qui vend et communique.', ['Flyers et affiches', 'Créations publicitaires', 'Visuels réseaux sociaux', 'Supports promotionnels', 'Packaging', 'Supports marketing']]),
  svc('design',
    ['Institutional & Editorial Design', 'Structured, readable publications for institutions.', ['Magazines', 'Student handbooks', 'Annual reports', 'Brochures', 'Prospectuses', 'Institutional publications']],
    ['Design institutionnel & éditorial', 'Des publications structurées et lisibles pour les institutions.', ['Magazines', 'Guides étudiants', 'Rapports annuels', 'Brochures', 'Prospectus', 'Publications institutionnelles']]),
  svc('design',
    ['Digital Marketing & Content', 'Content and campaigns designed to be seen and shared.', ['Social media campaigns', 'Digital ad creatives', 'Content design', 'Promotional campaigns', 'Video editing', 'Visual storytelling']],
    ['Marketing digital & contenu', 'Des contenus et campagnes faits pour être vus et partagés.', ['Campagnes réseaux sociaux', 'Créations publicitaires digitales', 'Design de contenu', 'Campagnes promotionnelles', 'Montage vidéo', 'Narration visuelle']]),
  svc('design',
    ['Event Branding & Creative Direction', 'One consistent visual story across every event touchpoint.', ['Event identity', 'Conference branding', 'Event backdrops', 'Stage graphics', 'Banners and roll-ups', 'Event campaign materials']],
    ['Identité d’événement & direction créative', 'Une histoire visuelle cohérente sur chaque support de l’événement.', ['Identité d’événement', 'Habillage de conférence', 'Backdrops', 'Habillage de scène', 'Bannières et roll-ups', 'Supports de campagne']]),
  svc('design',
    ['Web & Digital Experiences', 'Clean, usable interfaces and digital portfolios.', ['Website design', 'Landing pages', 'UI/UX design', 'Digital portfolios', 'Visual interface design']],
    ['Web & expériences digitales', 'Des interfaces claires et utilisables, et des portfolios en ligne.', ['Design de sites web', 'Landing pages', 'Design UI/UX', 'Portfolios digitaux', 'Design d’interface']]),
  svc('design',
    ['Print & Production', 'Print-ready artwork and production coordination.', ['Print-ready artwork', 'Banners', 'Business stationery', 'T-shirts', 'Promotional materials', 'Large-format print coordination']],
    ['Impression & production', 'Fichiers prêts à imprimer et suivi de production.', ['Fichiers prêts à imprimer', 'Bannières', 'Papeterie d’entreprise', 'T-shirts', 'Supports promotionnels', 'Impression grand format']]),
  svc('design',
    ['Creative Education & Mentorship', 'Practical teaching for emerging designers.', ['Graphic design training', 'Creative workshops', 'Design mentorship', 'AI-assisted creative workflows', 'Beginner design education']],
    ['Formation & mentorat', 'Un enseignement pratique pour les designers émergents.', ['Formation en design graphique', 'Ateliers créatifs', 'Mentorat', 'Workflows créatifs avec l’IA', 'Initiation au design']]),
  svc('photo',
    ['Photography & Event Coverage', 'A growing part of my practice: documenting moments and stories.', ['Event photography', 'Creative photography', 'Visual storytelling', 'Event documentation']],
    ['Photographie & couverture d’événements', 'Une part grandissante de ma pratique : documenter des moments et des histoires.', ['Photographie d’événements', 'Photographie créative', 'Narration visuelle', 'Documentation d’événements']]),
];

export interface Venture {
  name: string;
  status: Localized;
  text: Localized;
  future?: boolean;
}

export const VENTURES: Venture[] = [
  {
    name: 'B GRAPHFIX',
    status: { en: 'Existing', fr: 'Actif' },
    text: {
      en: 'A creative design identity focused on graphic design, branding, visual communication and commercial creative solutions.',
      fr: 'Une identité créative dédiée au design graphique, à l’identité de marque, à la communication visuelle et aux solutions créatives commerciales.',
    },
  },
  {
    name: 'YAJE Group',
    status: { en: 'Growing', fr: 'En croissance' },
    text: {
      en: 'A growing creative enterprise built around the vision of connecting different creative and business activities.',
      fr: 'Une entreprise créative en pleine croissance, bâtie sur la vision de relier différentes activités créatives et commerciales.',
    },
  },
  {
    name: 'YAJE Academy',
    status: { en: 'Existing', fr: 'Actif' },
    text: {
      en: 'A creative education and mentorship initiative for graphic design training and emerging talent. I created and led its Graphic Design Fellowship.',
      fr: 'Une initiative de formation et de mentorat en design graphique pour les talents émergents. J’ai créé et dirigé sa Graphic Design Fellowship.',
    },
  },
  {
    name: 'Future ventures',
    status: { en: 'Future vision', fr: 'Vision future' },
    text: {
      en: 'An expanding vision that includes YAJE Print, technology, advertising, printing and other creative business opportunities.',
      fr: 'Une vision qui s’élargit : YAJE Print, technologie, publicité, impression et d’autres opportunités créatives.',
    },
    future: true,
  },
];

export interface Role {
  when: Localized;
  org: string;
  role: Localized;
  text: Localized;
}

export const EXPERIENCE: Role[] = [
  {
    when: { en: '2024 — Present', fr: '2024 — Aujourd’hui' },
    org: 'The ICT University',
    role: { en: 'Graphic Designer / Lead Graphic Designer', fr: 'Graphiste / Graphiste principal' },
    text: {
      en: 'Institutional branding, student handbooks, magazines, promotional designs, event visuals and visual communication.',
      fr: 'Identité institutionnelle, guides étudiants, magazines, supports promotionnels, visuels d’événements et communication visuelle.',
    },
  },
  {
    when: { en: '2022 — Present', fr: '2022 — Aujourd’hui' },
    org: 'HighUpWeb Company & Academy',
    role: { en: 'Graphic Designer and Graphic Design Tutor', fr: 'Graphiste et formateur en design graphique' },
    text: {
      en: 'Commercial design, print materials, visual communication and graphic design education.',
      fr: 'Design commercial, supports imprimés, communication visuelle et formation en design graphique.',
    },
  },
  {
    when: { en: 'Founder', fr: 'Fondateur' },
    org: 'YAJE Academy',
    role: { en: 'Creator and Lead, Graphic Design Fellowship', fr: 'Créateur et responsable, Graphic Design Fellowship' },
    text: { en: 'Creative education, mentorship and practical design training.', fr: 'Formation créative, mentorat et pratique du design.' },
  },
  {
    when: { en: 'Studio', fr: 'Studio' },
    org: 'B GRAPHFIX',
    role: { en: 'Creative design identity', fr: 'Identité créative' },
    text: { en: 'Commercial design practice.', fr: 'Pratique de design commercial.' },
  },
  {
    when: { en: 'Branding', fr: 'Identité' },
    org: 'CICFEST UK',
    role: { en: 'Branding and visual identity', fr: 'Identité de marque et visuelle' },
    text: { en: 'Cameroon International Cultural Festival UK.', fr: 'Festival culturel international du Cameroun, Royaume-Uni.' },
  },
  {
    when: { en: 'Committee', fr: 'Comité' },
    org: 'ICT4Africa',
    role: { en: 'Media, Communications and Public Relations', fr: 'Médias, communication et relations publiques' },
    text: { en: 'Committee experience in media and communications.', fr: 'Expérience de comité en médias et communication.' },
  },
];
