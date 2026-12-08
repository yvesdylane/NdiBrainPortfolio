import { html } from '../site/html.js';
import type { Lang, Localized } from '../site/i18n.js';
import { icon, renderPage } from '../site/layout.js';

const TEXT: Localized<{ title: string; heading: string; text: string; home: string; work: string }> = {
  en: { title: 'Page not found — NDI BRAIN WEBJE', heading: 'Lost the plot', text: 'This page doesn’t exist, or it moved. The work is still here.', home: 'Back home', work: 'See the work' },
  fr: { title: 'Page introuvable — NDI BRAIN WEBJE', heading: 'Page introuvable', text: 'Cette page n’existe pas, ou elle a été déplacée. Le travail, lui, est toujours là.', home: 'Retour à l’accueil', work: 'Voir le travail' },
};

export function renderNotFound(lang: Lang): string {
  const T = TEXT[lang];
  const body = html`<section class="page-head not-found">
  <div class="wide">
    <p class="lbl in">404</p>
    <h1 class="display-page"><span class="ln"><span class="rise">${T.heading}</span></span></h1>
    <p class="lead in">${T.text}</p>
    <div class="btn-row in"><a class="btn p lg" href="/">${T.home}</a><a class="btn s lg" href="/work">${T.work} ${icon.arrow()}</a></div>
  </div>
</section>`;
  return renderPage({ lang, title: T.title, description: T.text, active: 'home', body, contact: false, path: '/404', noindex: true });
}
