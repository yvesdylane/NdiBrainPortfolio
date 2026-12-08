import { SERVICES, type Service } from '../content/data.js';
import { CONTACT } from '../content/ui.js';
import { html, raw, type SafeHtml } from '../site/html.js';
import type { Lang, Localized } from '../site/i18n.js';
import { icon, renderPage } from '../site/layout.js';
import { LIMITS, TIMELINES, type Enquiry, type EnquiryError, type EnquiryField } from './enquiry.js';

const TEXT: Localized<{
  title: string;
  description: string;
  heading: string;
  intro: string;
  design: string;
  photo: string;
  askDesign: string;
  askPhoto: string;
  formLabel: string;
  form1: string;
  form2: string;
  direct: string;
  directText: string;
  cv: string;
  note: string;
  fields: Record<EnquiryField, string>;
  optional: string;
  choose: string;
  other: string;
  timelines: Record<(typeof TIMELINES)[number], string>;
  send: string;
  sent: string;
  sentText: string;
  fix: string;
  errors: Record<EnquiryError, string>;
}> = {
  en: {
    title: 'Graphic Designer in Yaoundé — Logo, Branding & Print | Ndi Brain Webje',
    description: 'Need a graphic designer in Yaoundé or anywhere in Cameroon? Logo and brand identity, flyers and posters, magazines, event branding, websites, print and event photography by Ndi Brain Webje.',
    heading: 'Work with me',
    intro: 'Every service starts with a conversation about your goals. Pick a service, then tell me about your project below — or write on WhatsApp.',
    design: 'Graphic design',
    photo: 'Photography',
    askDesign: 'Ask about design work',
    askPhoto: 'Ask about a shoot',
    formLabel: 'Project enquiry',
    form1: 'Tell me about',
    form2: 'your project',
    direct: 'Prefer to talk directly?',
    directText: 'Message me on WhatsApp or by email and I will reply quickly.',
    cv: 'Download my CV',
    note: 'I usually reply within a day.',
    fields: { name: 'Full name', email: 'Email', organisation: 'Organisation', service: 'Service needed', timeline: 'Timeline', message: 'Project description' },
    optional: 'optional',
    choose: 'Choose a service',
    other: 'Other',
    timelines: { flexible: 'Flexible', asap: 'As soon as possible', month: 'Within a month', quarter: 'In 1–3 months' },
    send: 'Send enquiry',
    sent: 'Thank you — your enquiry is in.',
    sentText: 'I’ll read it and reply by email, usually within a day.',
    fix: 'Please check the highlighted fields.',
    errors: {
      required: 'Please fill this in.',
      email: 'Please enter a valid email address.',
      tooLong: 'This is too long.',
      tooShort: `Please tell me a little more (at least ${LIMITS.messageMin} characters).`,
      choice: 'Please choose one of the options.',
    },
  },
  fr: {
    title: 'Graphiste à Yaoundé — logo, identité visuelle, impression | Ndi Brain Webje',
    description: 'Besoin d’un graphiste à Yaoundé ou ailleurs au Cameroun ? Création de logo et identité visuelle, flyers et affiches, magazines, événements, sites web, impression et photographie par Ndi Brain Webje.',
    heading: 'Travaillons ensemble',
    intro: 'Chaque service commence par une conversation sur vos objectifs. Choisissez un service, puis parlez-moi de votre projet ci-dessous — ou écrivez sur WhatsApp.',
    design: 'Design graphique',
    photo: 'Photographie',
    askDesign: 'Demander un design',
    askPhoto: 'Demander une séance',
    formLabel: 'Demande de projet',
    form1: 'Parlez-moi de',
    form2: 'votre projet',
    direct: 'Vous préférez échanger directement ?',
    directText: 'Écrivez-moi sur WhatsApp ou par email, je réponds rapidement.',
    cv: 'Télécharger mon CV',
    note: 'Je réponds généralement sous 24 h.',
    fields: { name: 'Nom complet', email: 'Email', organisation: 'Organisation', service: 'Service souhaité', timeline: 'Délai', message: 'Description du projet' },
    optional: 'facultatif',
    choose: 'Choisir un service',
    other: 'Autre',
    timelines: { flexible: 'Flexible', asap: 'Dès que possible', month: 'Sous un mois', quarter: 'D’ici 1 à 3 mois' },
    send: 'Envoyer la demande',
    sent: 'Merci — votre demande est bien arrivée.',
    sentText: 'Je la lis et je vous réponds par email, généralement sous 24 h.',
    fix: 'Merci de vérifier les champs signalés.',
    errors: {
      required: 'Merci de remplir ce champ.',
      email: 'Merci d’indiquer une adresse email valide.',
      tooLong: 'C’est trop long.',
      tooShort: `Dites-m’en un peu plus (au moins ${LIMITS.messageMin} caractères).`,
      choice: 'Merci de choisir une des options.',
    },
  },
};

export interface FormState {
  values?: Partial<Enquiry>;
  errors?: Partial<Record<EnquiryField, EnquiryError>>;
  sent?: boolean;
}

function cards(list: Service[], lang: Lang, start: number): SafeHtml {
  return html`<ul class="svc-grid">${list.map(
    (s, i) => html`<li class="svc-card rv">
      <span class="lbl">${String(start + i).padStart(2, '0')}</span>
      <h3>${s.title[lang]}</h3>
      <p class="muted">${s.text[lang]}</p>
      <ul class="svc-items">${s.items[lang].map((x) => html`<li>${x}</li>`)}</ul>
    </li>`,
  )}</ul>`;
}

export function renderHire(lang: Lang, state: FormState = {}): string {
  const T = TEXT[lang];
  const v = state.values ?? {};
  const err = state.errors ?? {};
  const design = SERVICES.filter((s) => s.group === 'design');
  const photo = SERVICES.filter((s) => s.group === 'photo');
  const hasErrors = Object.keys(err).length > 0;

  const field = (name: EnquiryField, control: SafeHtml, opts: { optional?: boolean; wide?: boolean } = {}) => {
    const e = err[name];
    return html`<div class="fld${opts.wide ? ' wide-fld' : ''}${e ? ' has-error' : ''}">
      <label for="f-${name}">${T.fields[name]}${opts.optional ? html` <span class="opt">(${T.optional})</span>` : ''}</label>
      ${control}
      ${e ? html`<p class="fld-error" id="e-${name}">${T.errors[e]}</p>` : ''}
    </div>`;
  };
  const aria = (name: EnquiryField) => (err[name] ? raw(`aria-invalid="true" aria-describedby="e-${name}"`) : '');
  const serviceOptions = [...SERVICES.map((s) => s.title[lang]), 'other'];

  const form = state.sent
    ? html`<div class="form-card sent" role="status"><p class="sent-title">${T.sent}</p><p class="muted">${T.sentText}</p></div>`
    : html`<form class="form-card" method="post" action="/work-with-me#enquiry" novalidate>
      ${hasErrors ? html`<p class="form-error" role="alert">${T.fix}</p>` : ''}
      ${field('name', html`<input id="f-name" name="name" type="text" autocomplete="name" required maxlength="${LIMITS.name}" value="${v.name ?? ''}" ${aria('name')}>`)}
      ${field('email', html`<input id="f-email" name="email" type="email" autocomplete="email" required maxlength="${LIMITS.email}" value="${v.email ?? ''}" ${aria('email')}>`)}
      ${field('organisation', html`<input id="f-organisation" name="organisation" type="text" autocomplete="organization" maxlength="${LIMITS.organisation}" value="${v.organisation ?? ''}" ${aria('organisation')}>`, { optional: true })}
      ${field('service', html`<select id="f-service" name="service" ${aria('service')}><option value="">${T.choose}</option>${serviceOptions.map(
        (o) => html`<option value="${o}" ${v.service === o ? raw('selected') : ''}>${o === 'other' ? T.other : o}</option>`,
      )}</select>`, { optional: true })}
      ${field('timeline', html`<select id="f-timeline" name="timeline" ${aria('timeline')}>${TIMELINES.map(
        (k) => html`<option value="${k}" ${v.timeline === k ? raw('selected') : ''}>${T.timelines[k]}</option>`,
      )}</select>`, { optional: true, wide: true })}
      ${field('message', html`<textarea id="f-message" name="message" rows="6" required maxlength="${LIMITS.message}" ${aria('message')}>${v.message ?? ''}</textarea>`, { wide: true })}
      <div class="hp" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
      <div class="wide-fld"><button type="submit" class="btn p lg">${T.send} ${icon.arrow()}</button></div>
    </form>`;

  const body = html`
<section class="page-head">
  <div class="wide">
    <p class="lbl in">${T.heading}</p>
    <h1 class="display-page"><span class="ln"><span class="rise">${T.heading}</span></span></h1>
    <p class="lead in" style="animation-delay:.2s">${T.intro}</p>
  </div>
</section>

<section class="band-bg svc-sec" aria-labelledby="g-design">
  <div class="wide">
    <h2 id="g-design" class="display-lg rv">${T.design}</h2>
    ${cards(design, lang, 1)}
    <div class="rv svc-cta"><a class="btn p lg" href="#enquiry">${T.askDesign} ${icon.arrow()}</a></div>
  </div>
</section>

<section class="band-bga svc-sec" aria-labelledby="g-photo">
  <div class="wide">
    <h2 id="g-photo" class="display-lg rv">${T.photo}</h2>
    <div class="photo-svc">${cards(photo, lang, design.length + 1)}<img class="rv" src="/img/lens-01.jpg" alt="" loading="lazy"></div>
    <div class="rv svc-cta"><a class="btn p lg" href="#enquiry">${T.askPhoto} ${icon.arrow()}</a></div>
  </div>
</section>

<section id="enquiry" class="band-bg sec" aria-labelledby="enq-title">
  <div class="wide split-5-7">
    <div>
      <p class="lbl rv">${T.formLabel}</p>
      <h2 id="enq-title" class="display-xl"><span class="ln"><span class="rise">${T.form1}</span></span><span class="ln"><span class="rise">${T.form2}</span></span></h2>
      <p class="direct rv">${T.direct}</p>
      <p class="muted rv">${T.directText}</p>
      <div class="btn-row rv direct-btns">
        <a class="btn p md" href="${CONTACT.whatsapp || '#'}">WhatsApp ${icon.arrow(16)}</a>
        <a class="btn s md" href="${CONTACT.email || '#'}">Email</a>
        <a class="btn s md" href="${CONTACT.cv}" download>${T.cv} ↓</a>
      </div>
      <p class="lbl rv">${T.note}</p>
    </div>
    ${form}
  </div>
</section>`;

  return renderPage({ lang, title: T.title, description: T.description, active: 'hire', body, contact: false, path: '/work-with-me', noindex: !!state.sent });
}
