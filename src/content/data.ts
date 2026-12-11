import type { Localized } from '../site/i18n.js';

import { image } from './images.js';
import { credit, WORK, workTitle, type ClientWork, type WorkLine } from './work.js';

/**
 * The portfolio's content. Work images live in src/content/work.ts (one line
 * per image, grouped by client); projects below pick their cover from them and
 * show the whole client's set as their gallery. `tone` paints a placeholder of
 * the same shape where no image exists yet.
 */

export type CategoryKey = 'brand' | 'edit' | 'event' | 'social' | 'print';

export const CATEGORIES: { key: CategoryKey; label: Localized }[] = [
  { key: 'brand', label: { en: 'Branding', fr: 'Identité' } },
  { key: 'social', label: { en: 'Social media', fr: 'Réseaux sociaux' } },
  { key: 'event', label: { en: 'Events', fr: 'Événements' } },
  { key: 'print', label: { en: 'Print & merch', fr: 'Impression & objets' } },
  { key: 'edit', label: { en: 'Editorial', fr: 'Éditorial' } },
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
  /** Backing colour for a transparent logo. */
  bg?: string;
  /** CSS object-position when the image is cropped (e.g. '50% 20%'). */
  focus?: string;
}

export interface Project {
  slug: string;
  title: string;
  /** '' when the year is not known */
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
  gallery: (Media & { title?: Localized })[];
}

export const TONES = ['#C8A97A', '#8C7259', '#D9C6A5', '#6F6152', '#B58E5B', '#A39581', '#7C8A86', '#C48F6B', '#5E5A52', '#BFA27E', '#9C8466', '#D2B48C'];
const tone = (i: number) => TONES[i % TONES.length];

const clientOf = (client: string): ClientWork => {
  const found = WORK.find((w) => w.client === client);
  if (!found) throw new Error(`No work for client "${client}"`);
  return found;
};

/** A managed image as Media, with its real proportions. */
function workMedia(work: ClientWork, line: WorkLine, i: number): Media & { title: Localized } {
  const img = image(`${work.client}/${line[0]}`);
  const title = workTitle(line);
  return { ratio: img.width / img.height, tone: tone(i), img: img.id, bg: work.backing?.[line[0]], title, alt: credit(work, line) };
}

const galleryOf = (client: string) => {
  const work = clientOf(client);
  return work.lines.map((line, i) => workMedia(work, line, i));
};
const coverOf = (client: string, slug: string, focus?: string): Media => {
  const work = clientOf(client);
  const line = work.lines.find((l) => l[0] === slug);
  if (!line) throw new Error(`No image "${slug}" for "${client}"`);
  return { ...workMedia(work, line, 0), ratio: 16 / 10, focus };
};

/** Same-shaped placeholders for a project whose images are not supplied yet. */
const placeholderGallery = (seed: number): Media[] =>
  [1.33, 0.8, 1.5, 0.75, 1, 1.33].map((ratio, i) => ({ ratio, tone: tone(seed + i * 5) }));

const STORY_TODO: Localized = {
  en: '[Add the story of this project: the challenge, the idea and the result, in a few sentences.]',
  fr: '[Ajoutez l’histoire du projet : le défi, l’idée et le résultat, en quelques phrases.]',
};

export const PROJECTS: Project[] = [
  {
    slug: 'cicfest-uk',
    title: 'CICFEST UK',
    year: '2026',
    disciplines: { en: 'Event branding · Social media · Merch', fr: 'Identité d’événement · Réseaux sociaux · Objets' },
    blurb: {
      en: 'The full visual campaign of a Cameroonian cultural festival in Milton Keynes: stage, tickets, merch and a season of flyers.',
      fr: 'Toute la campagne visuelle d’un festival culturel camerounais à Milton Keynes : scène, billets, objets et une saison de flyers.',
    },
    client: 'The Cameroonian Community UK',
    role: { en: 'Branding and visual identity', fr: 'Identité de marque et visuelle' },
    years: { en: '2026', fr: '2026' },
    deliverables: {
      en: ['Festival identity', 'Stage branding', 'Tickets', 'Caps and T-shirts', 'Roll-ups', 'Social media campaign'],
      fr: ['Identité du festival', 'Habillage de scène', 'Billets', 'Casquettes et T-shirts', 'Roll-ups', 'Campagne réseaux sociaux'],
    },
    overview: {
      en: 'The visual identity of the Cameroon International Cultural Festival UK (25 July 2026, Milton Keynes), carried from the stage and the tickets to caps, T-shirts and the countdown, line-up and live-session flyers.',
      fr: 'L’identité visuelle du Cameroon International Cultural Festival UK (25 juillet 2026, Milton Keynes), déclinée de la scène et des billets jusqu’aux casquettes, T-shirts et aux flyers du compte à rebours, du line-up et des lives.',
    },
    story: STORY_TODO,
    cover: coverOf('cicfest', 'stage-branding-3'),
    gallery: galleryOf('cicfest'),
  },
  {
    slug: 'the-ict-university',
    title: 'The ICT University',
    year: '2026',
    disciplines: { en: 'Institutional · Campaigns · Events', fr: 'Institutionnel · Campagnes · Événements' },
    blurb: {
      en: 'Admissions campaigns, events and campus life for a university in Yaoundé, as its lead graphic designer.',
      fr: 'Campagnes d’admission, événements et vie de campus pour une université de Yaoundé, en tant que graphiste principal.',
    },
    client: 'The ICT University',
    role: { en: 'Graphic Designer / Lead Graphic Designer', fr: 'Graphiste / Graphiste principal' },
    years: { en: '2024 — Present', fr: '2024 — Aujourd’hui' },
    deliverables: {
      en: ['Admissions campaigns', 'Event posters', 'Conference visuals', 'Vehicle livery', 'Roll-ups', 'Social media'],
      fr: ['Campagnes d’admission', 'Affiches d’événements', 'Visuels de conférence', 'Habillage de véhicule', 'Roll-ups', 'Réseaux sociaux'],
    },
    overview: {
      en: 'As lead graphic designer, I shape how the university presents itself: semester admissions, new degree announcements, the e-Agriculture conference, a hackathon, Miss & Mister ICT-U, student elections and the university coach.',
      fr: 'En tant que graphiste principal, je façonne l’image de l’université : admissions de chaque semestre, annonces de nouveaux diplômes, conférence e-Agriculture, hackathon, Miss & Mister ICT-U, élections étudiantes et car de l’université.',
    },
    story: STORY_TODO,
    cover: coverOf('ict-university', 'coach-bus-mockup', '50% 60%'),
    gallery: galleryOf('ict-university'),
  },
  {
    slug: 'bold-impact',
    title: 'BOLD Impact',
    year: '',
    disciplines: { en: 'Brand identity · Brand applications', fr: 'Identité de marque · Déclinaisons' },
    blurb: {
      en: 'A brand family — Group, Careers, Conversations, Impressions — and everything it is printed on.',
      fr: 'Une famille de marques — Group, Careers, Conversations, Impressions — et tout ce sur quoi elle s’imprime.',
    },
    client: 'BOLD Impact',
    role: { en: 'Brand designer', fr: 'Designer de marque' },
    years: { en: '—', fr: '—' },
    deliverables: {
      en: ['Logo and brand family', 'Signage', 'Apparel', 'Mugs, pens and keychains', 'Flags and posters'],
      fr: ['Logo et famille de marques', 'Signalétique', 'Textile', 'Mugs, stylos et porte-clés', 'Drapeaux et affiches'],
    },
    overview: {
      en: 'A target-mark identity for BOLD Impact and its sub-brands, then applied across signage, apparel, merchandise and outdoor posters.',
      fr: 'Une identité autour d’une cible pour BOLD Impact et ses sous-marques, déclinée sur la signalétique, le textile, les objets et l’affichage.',
    },
    story: STORY_TODO,
    cover: coverOf('bold-impact', 'logo-on-the-builiding-mockup-1'),
    gallery: galleryOf('bold-impact'),
  },
  {
    slug: 'canmua',
    title: 'CANMUA',
    year: '2025 — 2026',
    disciplines: { en: 'Event campaign · Social media', fr: 'Campagne d’événement · Réseaux sociaux' },
    blurb: {
      en: 'Cameroon’s Next Makeup Artist, season 2: jury, guests, team and finale, plus Queen’s Beauty masterclasses.',
      fr: 'Cameroon’s Next Makeup Artist, saison 2 : jury, invités, équipe et finale, et les masterclasses Queen’s Beauty.',
    },
    client: 'CANMUA — Cameroon’s Next Makeup Artist',
    role: { en: 'Visual designer', fr: 'Graphiste' },
    years: { en: '2025 — 2026', fr: '2025 — 2026' },
    deliverables: {
      en: ['Competition campaign', 'Jury and guest flyers', 'Team flyers', 'Masterclass flyers', 'Price list'],
      fr: ['Campagne du concours', 'Flyers jury et invités', 'Flyers de l’équipe', 'Flyers de masterclass', 'Liste de prix'],
    },
    overview: {
      en: 'The campaign for season 2 of Cameroon’s Next Makeup Artist (28–29 August 2025, Mboppi Hall), in English and French, and the training flyers and price list for Queen’s Beauty Studio.',
      fr: 'La campagne de la saison 2 de Cameroon’s Next Makeup Artist (28–29 août 2025, Mboppi Hall), en anglais et en français, et les flyers de formation et la liste de prix de Queen’s Beauty Studio.',
    },
    story: STORY_TODO,
    cover: coverOf('canmua-project', 'canmua-2025-11', '50% 30%'),
    gallery: galleryOf('canmua-project'),
  },
  {
    slug: 'intellibra-pink-gala',
    title: 'Intellibra Pink Gala',
    year: '2025',
    disciplines: { en: 'Event branding · Photography', fr: 'Identité d’événement · Photographie' },
    blurb: {
      en: 'A breast-cancer awareness gala in Yaoundé: the campaign, the venue dressing and the night itself.',
      fr: 'Un gala de sensibilisation au cancer du sein à Yaoundé : la campagne, l’habillage du lieu et la soirée elle-même.',
    },
    client: 'Anora — Intellibra',
    role: { en: 'Visual designer', fr: 'Graphiste' },
    years: { en: '2025', fr: '2025' },
    deliverables: {
      en: ['Campaign flyers', 'Sponsor backdrop', 'Badges', 'Roll-ups', 'T-shirt', 'Event photos'],
      fr: ['Flyers de campagne', 'Backdrop des partenaires', 'Badges', 'Roll-ups', 'T-shirt', 'Photos de l’événement'],
    },
    overview: {
      en: 'Everything visual for the Intellibra Pink Gala (17 October 2025, Yaahot Hotel, Yaoundé): the teaser, venue and dress-code flyers, the 5 × 2 m backdrop, badges, roll-ups and T-shirt, and photos of the evening.',
      fr: 'Tout le visuel de l’Intellibra Pink Gala (17 octobre 2025, Yaahot Hotel, Yaoundé) : teaser, flyers du lieu et du dress code, backdrop de 5 × 2 m, badges, roll-ups et T-shirt, et photos de la soirée.',
    },
    story: STORY_TODO,
    cover: coverOf('pink-gala', 'dsc09373', '50% 40%'),
    gallery: galleryOf('pink-gala'),
  },
  {
    slug: 'logo-projects',
    title: 'Logo projects',
    year: '',
    disciplines: { en: 'Logo design · Brand identity', fr: 'Création de logo · Identité' },
    blurb: {
      en: 'Logos for a church movement, a beauty studio, a dessert lounge, a digital agency and a worship community.',
      fr: 'Des logos pour un mouvement d’église, un studio de beauté, un dessert lounge, une agence digitale et une communauté de louange.',
    },
    client: 'Various clients',
    role: { en: 'Logo designer', fr: 'Créateur de logos' },
    years: { en: '—', fr: '—' },
    deliverables: {
      en: ['Generation in Christ', 'Queen’s Beauty Studio', 'Lina’s Dessert Lounge', 'Sovate Digital', 'Worship Hub'],
      fr: ['Generation in Christ', 'Queen’s Beauty Studio', 'Lina’s Dessert Lounge', 'Sovate Digital', 'Worship Hub'],
    },
    overview: {
      en: 'A selection of logo work: marks built to stay clear and recognisable from a phone screen to a shop front.',
      fr: 'Une sélection de logos : des signes pensés pour rester clairs et reconnaissables, de l’écran d’un téléphone à une devanture.',
    },
    story: STORY_TODO,
    cover: coverOf('logo-projects', 'official-queen-s-logo-mock-2'),
    gallery: galleryOf('logo-projects'),
  },
  {
    slug: 'yaje-academy',
    title: 'YAJE Academy',
    year: '',
    disciplines: { en: 'Creative education · Mentorship', fr: 'Formation créative · Mentorat' },
    blurb: { en: 'The Graphic Design Fellowship I created to train and mentor emerging designers.', fr: 'La Graphic Design Fellowship que j’ai créée pour former et accompagner de jeunes designers.' },
    client: 'YAJE Academy',
    role: { en: 'Creator and lead, Graphic Design Fellowship', fr: 'Créateur et responsable, Graphic Design Fellowship' },
    years: { en: '—', fr: '—' },
    deliverables: { en: ['Fellowship programme', 'Hands-on sessions', 'Mentorship', 'Certificates'], fr: ['Programme de la Fellowship', 'Ateliers pratiques', 'Mentorat', 'Certificats'] },
    overview: {
      en: 'The Graphic Design Fellowship at YAJE Academy, with the Langmi Prosper Foundation: weeks of hands-on sessions on real campaign workflows, ending with certificates for the fellows.',
      fr: 'La Graphic Design Fellowship de YAJE Academy, avec la Langmi Prosper Foundation : des semaines d’ateliers pratiques sur de vrais déroulés de campagne, conclues par la remise des certificats.',
    },
    story: STORY_TODO,
    cover: coverOf('yaje-academy', 'yaje-1'),
    gallery: galleryOf('yaje-academy'),
  },
  // Projects still waiting for their images: placeholders until they are supplied.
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
    cover: { ratio: 16 / 10, tone: '#141414', image: '/img/graphfix-banner.jpg', alt: { en: 'B GRAPHFIX, the design brand of Ndi Brain Webje', fr: 'B GRAPHFIX, la marque de design de Ndi Brain Webje' } },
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

/**
 * Every design piece (photos left out), interleaved across clients so the
 * gallery opens on a mix rather than one client at a time.
 */
export const PIECES: Piece[] = (() => {
  const perClient = WORK.map((work) =>
    work.lines
      .filter((line) => line[3] !== 'photo')
      .map((line, i): Piece => ({
        ...workMedia(work, line, i),
        slug: `${work.client}-${line[0]}`,
        title: { en: `${work.name} — ${line[1]}`, fr: `${work.name} — ${line[2]}` },
        category: line[3] as CategoryKey,
        client: work.name,
        year: line[4] ?? work.year,
      })),
  );
  const out: Piece[] = [];
  for (let i = 0; out.length < perClient.flat().length; i++) for (const list of perClient) if (list[i]) out.push(list[i]);
  return out;
})();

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
