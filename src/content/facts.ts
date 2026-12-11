import type { Localized } from '../site/i18n.js';

/**
 * The same facts in the third person, for /llms.txt only: AI assistants answer
 * "who is Ndi Brain Webje?" from these. The visible page uses QUICK_FACTS
 * below (first person, as the owner's brief asks). Keep both true to the site.
 */
export const ABOUT_FACTS: { q: Localized; a: Localized }[] = [
  {
    q: { en: 'Who is Ndi Brain Webje?', fr: 'Qui est Ndi Brain Webje ?' },
    a: {
      en: 'Ndi Brain Webje, also known as NDI BRIAN W. and by his studio name B GraphFix, is a Cameroonian graphic designer, brand strategist, visual communicator, photographer and creative entrepreneur based in Yaoundé, Cameroon. He has been designing since 2019 and is the Lead Graphic Designer at The ICT University in Messassi, Yaoundé.',
      fr: 'Ndi Brain Webje, aussi connu sous le nom de NDI BRIAN W. et sous son nom de studio B GraphFix, est un graphiste, stratège de marque, communicant visuel, photographe et entrepreneur créatif camerounais basé à Yaoundé, au Cameroun. Il crée depuis 2019 et est le graphiste principal de The ICT University à Messassi, Yaoundé.',
    },
  },
  {
    q: { en: 'What does Ndi Brain Webje do?', fr: 'Que fait Ndi Brain Webje ?' },
    a: {
      en: 'He designs logos and brand identities, institutional and editorial publications, event branding, social media campaigns, print and merchandise, and he photographs events. Through the YAJE Academy Graphic Design Fellowship, he also trains and mentors young designers.',
      fr: 'Il crée des logos et des identités de marque, des publications institutionnelles et éditoriales, l’identité d’événements, des campagnes pour les réseaux sociaux, des supports imprimés et des objets, et il photographie des événements. Avec la Graphic Design Fellowship de YAJE Academy, il forme et accompagne aussi de jeunes designers.',
    },
  },
  {
    q: { en: 'Who has Ndi Brain Webje worked with?', fr: 'Avec qui Ndi Brain Webje a-t-il travaillé ?' },
    a: {
      en: 'His clients include The ICT University, CICFEST UK (the Cameroonian Community UK’s cultural festival), BOLD Impact, CANMUA (Cameroon’s Next Makeup Artist), Queen’s Beauty Studio, the Intellibra Pink Gala, YAJE Academy and ICT4Africa.',
      fr: 'Ses clients comptent The ICT University, CICFEST UK (le festival culturel de la Cameroonian Community UK), BOLD Impact, CANMUA (Cameroon’s Next Makeup Artist), Queen’s Beauty Studio, l’Intellibra Pink Gala, YAJE Academy et ICT4Africa.',
    },
  },
  {
    q: { en: 'Where did Ndi Brain Webje study?', fr: 'Où Ndi Brain Webje a-t-il étudié ?' },
    a: {
      en: 'He attended Longla Comprehensive College (L.C.C.) Mankon in Bamenda and is pursuing further studies in Computer Graphics and Web Design at Yaoundé International Business School (YIBS). He also learned through self-study, professional training and practice.',
      fr: 'Il a fréquenté le Longla Comprehensive College (L.C.C.) Mankon à Bamenda et poursuit des études en infographie et design web à Yaoundé International Business School (YIBS). Il s’est aussi formé en autodidacte, par des formations professionnelles et par la pratique.',
    },
  },
  {
    q: { en: 'Where can I see more of his work?', fr: 'Où voir plus de ses travaux ?' },
    a: {
      en: 'On this site, on Facebook (facebook.com/ndi.brain.1), where he posts most often, on his Pixieset gallery (bgraphfix.pixieset.com), on Instagram as @b_graphfix_concepts and on TikTok as @b.graphfix.',
      fr: 'Sur ce site, sur Facebook (facebook.com/ndi.brain.1), où il publie le plus, sur sa galerie Pixieset (bgraphfix.pixieset.com), sur Instagram (@b_graphfix_concepts) et sur TikTok (@b.graphfix).',
    },
  },
  {
    q: { en: 'Where is Ndi Brain Webje based?', fr: 'Où est basé Ndi Brain Webje ?' },
    a: {
      en: 'In Yaoundé, Cameroon. He works with clients in Cameroon and abroad, such as CICFEST UK in the United Kingdom, in English and French.',
      fr: 'À Yaoundé, au Cameroun. Il travaille avec des clients au Cameroun et à l’étranger, comme CICFEST UK au Royaume-Uni, en français et en anglais.',
    },
  },
  {
    q: { en: 'How can I hire Ndi Brain Webje?', fr: 'Comment engager Ndi Brain Webje ?' },
    a: {
      en: 'Send a project or event enquiry through the form on the “Work with me” page of ndibrainwebje.com, or message him on WhatsApp, Facebook or LinkedIn.',
      fr: 'Envoyez votre demande de projet ou d’événement avec le formulaire de la page « Travaillons ensemble » sur ndibrainwebje.com, ou écrivez-lui sur WhatsApp, Facebook ou LinkedIn.',
    },
  },
];

/** Quick answers on /about, in his own voice (owner’s brief §02), also marked up as FAQPage. */
export const QUICK_FACTS: { q: Localized; a: Localized }[] = [
  {
    q: { en: 'What should you know about my work?', fr: 'Que faut-il savoir de mon travail ?' },
    a: {
      en: 'I am Ndi Brain Webje, also known as NDI BRIAN W. and by my studio name B GraphFix: a Cameroonian graphic designer, visual communicator and creative entrepreneur based in Yaoundé. I have been designing since 2019 and serve as Lead Graphic Designer at The ICT University in Messassi, Yaoundé.',
      fr: 'Je suis Ndi Brain Webje, aussi connu sous le nom de NDI BRIAN W. et sous mon nom de studio B GraphFix : graphiste, communicant visuel et entrepreneur créatif camerounais basé à Yaoundé. Je crée depuis 2019 et je suis graphiste principal à The ICT University, à Messassi, Yaoundé.',
    },
  },
  {
    q: { en: 'What do I specialise in?', fr: 'Quelle est ma spécialité ?' },
    a: {
      en: 'Branding and visual identity, graphic and editorial design, and institutional communication are the core of my practice. I also work on digital campaigns, event branding and photography, and print production, and I train and mentor emerging designers through the YAJE Academy Graphic Design Fellowship.',
      fr: 'L’identité de marque, le design graphique et éditorial et la communication institutionnelle sont au cœur de ma pratique. Je travaille aussi sur des campagnes digitales, l’identité et la photographie d’événements, la production imprimée, et je forme et accompagne des designers émergents avec la Graphic Design Fellowship de YAJE Academy.',
    },
  },
  {
    q: { en: 'Who have I worked with?', fr: 'Avec qui ai-je travaillé ?' },
    a: {
      en: 'The ICT University, CICFEST UK (the Cameroonian Community UK’s cultural festival), BOLD Impact, CANMUA (Cameroon’s Next Makeup Artist), Queen’s Beauty Studio, the Intellibra Pink Gala, YAJE Academy and ICT4Africa, among others.',
      fr: 'The ICT University, CICFEST UK (le festival culturel de la Cameroonian Community UK), BOLD Impact, CANMUA (Cameroon’s Next Makeup Artist), Queen’s Beauty Studio, l’Intellibra Pink Gala, YAJE Academy et ICT4Africa, entre autres.',
    },
  },
  {
    q: { en: 'Where did I study?', fr: 'Où ai-je étudié ?' },
    a: {
      en: 'I attended Longla Comprehensive College (L.C.C.) Mankon in Bamenda and I am pursuing further studies in Computer Graphics and Web Design at Yaoundé International Business School (YIBS). Much of my craft also comes from self-learning, professional training and practice.',
      fr: 'J’ai fréquenté le Longla Comprehensive College (L.C.C.) Mankon à Bamenda et je poursuis des études en infographie et design web à Yaoundé International Business School (YIBS). Une grande part de mon savoir-faire vient aussi de l’autoformation, de formations professionnelles et de la pratique.',
    },
  },
  {
    q: { en: 'Where can you see more of my work?', fr: 'Où voir plus de mon travail ?' },
    a: {
      en: 'Here on this site, on Facebook (facebook.com/ndi.brain.1), where I post most often, on my Pixieset gallery (bgraphfix.pixieset.com), on Instagram as @b_graphfix_concepts and on TikTok as @b.graphfix.',
      fr: 'Ici sur ce site, sur Facebook (facebook.com/ndi.brain.1), où je publie le plus, sur ma galerie Pixieset (bgraphfix.pixieset.com), sur Instagram (@b_graphfix_concepts) et sur TikTok (@b.graphfix).',
    },
  },
  {
    q: { en: 'Where am I based?', fr: 'Où suis-je basé ?' },
    a: {
      en: 'In Yaoundé, Cameroon. I work with clients in Cameroon and abroad, such as CICFEST UK in the United Kingdom, in English and French.',
      fr: 'À Yaoundé, au Cameroun. Je travaille avec des clients au Cameroun et à l’étranger, comme CICFEST UK au Royaume-Uni, en français et en anglais.',
    },
  },
  {
    q: { en: 'How can we work together?', fr: 'Comment travailler ensemble ?' },
    a: {
      en: 'Tell me about your project through the form on the “Work with me” page, or message me on WhatsApp, Facebook, LinkedIn or by email.',
      fr: 'Parlez-moi de votre projet avec le formulaire de la page « Travaillons ensemble », ou écrivez-moi sur WhatsApp, Facebook, LinkedIn ou par email.',
    },
  },
];
