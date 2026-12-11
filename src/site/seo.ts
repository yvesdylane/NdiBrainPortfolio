import { PROJECTS, SERVICES } from '../content/data.js';
import { CONTACT } from '../content/ui.js';
import { LANGS, type Lang } from './i18n.js';

/** The public address of the site, without a trailing slash. Set SITE_URL in production. */
export function siteUrl(): string {
  return (process.env.SITE_URL || 'https://ndibrainwebje.com').replace(/\/+$/, '');
}

/** The full address of a page in one language (`https://…/work?lang=fr`), or the neutral one. */
export function pageUrl(path: string, lang?: Lang): string {
  const base = siteUrl() + (path === '/' ? '/' : path);
  return lang ? `${base}?lang=${lang}` : base;
}

export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', fr: 'fr_FR' };
export const SHARE_IMAGE = { path: '/img/og.jpg', width: 1200, height: 630 };

const PERSON_ID = () => `${siteUrl()}/#person`;
const BUSINESS_ID = () => `${siteUrl()}/#business`;
const WEBSITE_ID = () => `${siteUrl()}/#website`;

/** Social profiles once they are filled in (empty ones are left out). */
function sameAs(): string[] {
  return [CONTACT.facebook, CONTACT.instagram, CONTACT.linkedin, CONTACT.tiktok, CONTACT.portfolio].filter((u) => /^https?:\/\//.test(u));
}

const ADDRESS = { '@type': 'PostalAddress', addressLocality: 'Yaoundé', addressRegion: 'Centre', addressCountry: 'CM' };

const SKILLS: Record<Lang, string[]> = {
  en: ['Graphic design', 'Branding', 'Brand strategy', 'Visual identity', 'Logo design', 'Editorial design', 'Print design', 'Event branding', 'Social media design', 'Event photography', 'Design training'],
  fr: ['Design graphique', 'Identité de marque', 'Stratégie de marque', 'Identité visuelle', 'Création de logo', 'Design éditorial', 'Impression', 'Identité d’événement', 'Visuels réseaux sociaux', 'Photographie d’événements', 'Formation en design'],
};

/** Who he is: shared by every page so search engines connect the name, the job and the place. */
export function baseGraph(lang: Lang): object[] {
  const job = lang === 'fr' ? 'Graphiste' : 'Graphic Designer';
  return [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID(),
      url: siteUrl() + '/',
      name: 'NDI BRAIN WEBJE',
      alternateName: ['Ndi Brain Webje', 'NDI BRIAN W.'],
      inLanguage: LANGS.map((l) => (l === 'en' ? 'en' : 'fr')),
      publisher: { '@id': PERSON_ID() },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID(),
      name: 'Ndi Brain Webje',
      alternateName: ['NDI BRAIN WEBJE', 'NDI BRIAN W.', 'Ndi Brain W.', 'Ndi Brian', 'Ndi Brian Webje', 'B GraphFix', 'B GRAPHFIX'],
      jobTitle: [job, lang === 'fr' ? 'Communicant visuel' : 'Visual Communicator', lang === 'fr' ? 'Photographe' : 'Photographer'],
      description:
        lang === 'fr'
          ? 'Graphiste, communicant visuel et entrepreneur créatif basé à Yaoundé, Cameroun.'
          : 'Graphic designer, visual communicator and creative entrepreneur based in Yaoundé, Cameroon.',
      url: siteUrl() + '/',
      image: siteUrl() + '/img/portrait-light.jpg',
      address: ADDRESS,
      nationality: { '@type': 'Country', name: lang === 'fr' ? 'Cameroun' : 'Cameroon' },
      worksFor: { '@type': 'CollegeOrUniversity', name: 'The ICT University', url: 'https://ictuniversity.edu.cm/' },
      alumniOf: [
        { '@type': 'HighSchool', name: 'Longla Comprehensive College (L.C.C.) Mankon', address: { '@type': 'PostalAddress', addressLocality: 'Bamenda', addressCountry: 'CM' } },
        { '@type': 'CollegeOrUniversity', name: 'Yaoundé International Business School (YIBS)' },
      ],
      memberOf: { '@type': 'Organization', name: 'ICT4Africa', url: 'https://ictforafrica.org/' },
      knowsAbout: SKILLS[lang],
      knowsLanguage: ['en', 'fr'],
      ...(CONTACT.email ? { email: CONTACT.email.replace(/^mailto:/, '') } : {}),
      mainEntityOfPage: pageUrl('/about', lang),
      workExample: PROJECTS.map((p) => ({ '@type': 'CreativeWork', name: p.title, url: pageUrl(`/work/${p.slug}`, lang) })),
      ...(sameAs().length ? { sameAs: sameAs() } : {}),
    },
    {
      '@type': 'ProfessionalService',
      '@id': BUSINESS_ID(),
      name: lang === 'fr' ? 'NDI BRAIN WEBJE — Design graphique et photographie' : 'NDI BRAIN WEBJE — Graphic Design & Photography',
      alternateName: 'B GRAPHFIX',
      description:
        lang === 'fr'
          ? 'Graphiste à Yaoundé, Cameroun : création de logo, identité visuelle, design éditorial et institutionnel, impression, réseaux sociaux et photographie d’événements.'
          : 'Graphic designer in Yaoundé, Cameroon: logo design, branding, editorial and institutional design, print, social media and event photography.',
      url: siteUrl() + '/work-with-me',
      image: siteUrl() + SHARE_IMAGE.path,
      logo: siteUrl() + '/img/mark-dark.png',
      founder: { '@id': PERSON_ID() },
      address: ADDRESS,
      areaServed: [
        { '@type': 'City', name: 'Yaoundé' },
        { '@type': 'Country', name: lang === 'fr' ? 'Cameroun' : 'Cameroon' },
      ],
      knowsLanguage: ['en', 'fr'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: lang === 'fr' ? 'Services' : 'Services',
        itemListElement: SERVICES.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title[lang], description: s.text[lang], areaServed: 'CM' },
        })),
      },
      ...(sameAs().length ? { sameAs: sameAs() } : {}),
    },
  ];
}

/** Breadcrumbs for nested pages. */
export function breadcrumbs(lang: Lang, items: { name: string; path: string }[]): object {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: pageUrl(it.path, lang) })),
  };
}

/** An image he made, with the credit Google Images and AI answers show. */
export interface CreditedImage {
  /** Path under the site (e.g. /img/work/cicfest/stage-branding-3-1280.webp) */
  path: string;
  width: number;
  height: number;
  caption: string;
}

export function imageObject(img: CreditedImage): object {
  return {
    '@type': 'ImageObject',
    contentUrl: siteUrl() + img.path,
    width: img.width,
    height: img.height,
    caption: img.caption,
    name: img.caption,
    creator: { '@id': PERSON_ID() },
    creditText: 'Ndi Brain Webje',
    copyrightNotice: '© Ndi Brain Webje',
  };
}

/** A creative work (a project or an event's photos) made by him. */
export function creativeWork(
  lang: Lang,
  o: { type: string; name: string; description: string; path: string; image?: string; keywords?: string[]; client?: string; images?: CreditedImage[] },
): object {
  return {
    '@type': o.type,
    name: o.name,
    description: o.description,
    url: pageUrl(o.path, lang),
    inLanguage: lang,
    creator: { '@id': PERSON_ID() },
    image: siteUrl() + (o.image ?? SHARE_IMAGE.path),
    locationCreated: { '@type': 'Place', name: 'Yaoundé, Cameroon', address: ADDRESS },
    ...(o.keywords ? { keywords: o.keywords.join(', ') } : {}),
    ...(o.client ? { sourceOrganization: { '@type': 'Organization', name: o.client } } : {}),
    ...(o.images?.length ? { associatedMedia: o.images.map(imageObject) } : {}),
  };
}

/** Serializes JSON-LD safely inside a <script> element. */
export function jsonLd(graph: object[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
