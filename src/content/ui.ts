import type { Localized } from '../site/i18n.js';

/** Words shared by every page: menu, contact block, footer. */
export interface UiStrings {
  nav: { home: string; work: string; photo: string; eco: string; about: string; hire: string };
  skip: string;
  themeLabel: string;
  langLabel: string;
  menuLabel: string;
  contact: { label: string; line1: string; line2: string; text: string; note: string };
  footer: { desc: string; pages: string; connect: string; contact: string; cv: string; top: string };
  close: string;
  prev: string;
  next: string;
  view: string;
  /** Words shown inside the custom cursor over work. */
  cursor: { view: string; open: string; zoom: string; next: string };
}

export const UI: Localized<UiStrings> = {
  en: {
    nav: { home: 'Home', work: 'Work', photo: 'Photography', eco: 'Ecosystem', about: 'About', hire: 'Work with me' },
    skip: 'Skip to content',
    themeLabel: 'Switch between light and dark mode',
    langLabel: 'Passer en français',
    menuLabel: 'Menu',
    contact: {
      label: 'Contact',
      line1: 'Have a project',
      line2: 'or an event to cover?',
      text: 'Branding, print, a campaign or an event to photograph — tell me about it and let’s make it meaningful.',
      note: 'I usually reply within a day.',
    },
    footer: {
      desc: 'Graphic designer, visual communicator and creative entrepreneur based in Yaoundé, Cameroon. God is the greatest designer.',
      pages: 'Pages',
      connect: 'Connect',
      contact: 'Contact',
      cv: 'Download my CV',
      top: 'Back to top',
    },
    close: 'Close',
    prev: 'Previous',
    next: 'Next',
    view: 'View',
    cursor: { view: 'View', open: 'Open', zoom: 'Zoom', next: 'Next' },
  },
  fr: {
    nav: { home: 'Accueil', work: 'Réalisations', photo: 'Photographie', eco: 'Écosystème', about: 'À propos', hire: 'Travaillons ensemble' },
    skip: 'Aller au contenu',
    themeLabel: 'Basculer entre mode clair et sombre',
    langLabel: 'Switch to English',
    menuLabel: 'Menu',
    contact: {
      label: 'Contact',
      line1: 'Un projet',
      line2: 'ou un événement à couvrir ?',
      text: 'Identité, impression, campagne ou événement à photographier — parlez-m’en et donnons-lui du sens.',
      note: 'Je réponds généralement sous 24 h.',
    },
    footer: {
      desc: 'Graphiste, communicant visuel et entrepreneur créatif basé à Yaoundé, Cameroun. God is the greatest designer.',
      pages: 'Pages',
      connect: 'Réseaux',
      contact: 'Contact',
      cv: 'Télécharger mon CV',
      top: 'Haut de page',
    },
    close: 'Fermer',
    prev: 'Précédent',
    next: 'Suivant',
    view: 'Voir',
    cursor: { view: 'Voir', open: 'Ouvrir', zoom: 'Agrandir', next: 'Suivant' },
  },
};

/**
 * Contact links. Placeholders until the real handles are supplied: an empty
 * value hides the link everywhere.
 */
export const CONTACT = {
  whatsapp: 'https://wa.me/qr/FR5PYRUVNCESD1',
  email: '', // e.g. 'mailto:hello@ndibrainwebje.com'
  instagram: 'https://www.instagram.com/b_graphfix_concepts/',
  facebook: 'https://www.facebook.com/ndi.brain.1/',
  linkedin: 'https://www.linkedin.com/in/ndi-brain-w-1289a9268/',
  tiktok: 'https://www.tiktok.com/@b.graphfix',
  /** More of his work, hosted on Pixieset. */
  portfolio: 'https://bgraphfix.pixieset.com/bgraphfixdesigns/',
  cv: '/files/ndi-brain-webje-cv.pdf',
};
