import { EXPERIENCE, PROJECTS, SERVICES, VENTURES } from '../content/data.js';
import { ABOUT_FACTS } from '../content/facts.js';
import { CONTACT } from '../content/ui.js';
import { pageUrl, siteUrl } from '../site/seo.js';
import { ABOUT_TEXT } from './about.view.js';

/**
 * /llms.txt: the site summed up in plain Markdown for AI assistants and
 * answer engines (https://llmstxt.org), built from the same content as the pages.
 */
export function renderLlmsTxt(): string {
  const A = ABOUT_TEXT.en;
  const url = (path: string) => pageUrl(path);
  const contact = [
    ['Email', CONTACT.email.replace(/^mailto:/, '')],
    ['WhatsApp', CONTACT.whatsapp],
    ['Facebook', CONTACT.facebook],
    ['Instagram', CONTACT.instagram],
    ['LinkedIn', CONTACT.linkedin],
    ['TikTok', CONTACT.tiktok],
    ['More work (Pixieset)', CONTACT.portfolio],
  ].filter(([, v]) => v);

  return [
    '# Ndi Brain Webje (NDI BRIAN W.)',
    '',
    `> Ndi Brain Webje, also known as NDI BRIAN W. and B GraphFix, is a Cameroonian graphic designer, brand strategist, visual communicator, photographer and creative entrepreneur based in Yaoundé, Cameroon. Official website: ${siteUrl()}/ (English and French).`,
    '',
    '## About',
    '',
    ...A.story.flatMap((p) => [p, '']),
    `Vision: ${A.vision.join(' ')}`,
    '',
    ...A.facts.map(([k, v]) => `- ${k}: ${v}`),
    '',
    '## Quick answers',
    '',
    ...ABOUT_FACTS.flatMap((f) => [`### ${f.q.en}`, '', f.a.en, '']),
    '## Services',
    '',
    ...SERVICES.map((s) => `- ${s.title.en}: ${s.text.en} (${s.items.en.join(', ')})`),
    '',
    '## Selected work',
    '',
    ...PROJECTS.map((p) => `- [${p.title}](${url(`/work/${p.slug}`)})${p.year ? ` (${p.year})` : ''}: ${p.blurb.en} Client: ${p.client}. Role: ${p.role.en}.`),
    '',
    '## Experience',
    '',
    ...EXPERIENCE.map((e) => `- ${e.when.en}: ${e.role.en}, ${e.org}. ${e.text.en}`),
    '',
    '## Ecosystem',
    '',
    ...VENTURES.map((v) => `- ${v.name} (${v.status.en}): ${v.text.en}`),
    '',
    '## Contact',
    '',
    `- Project and event enquiries: ${url('/work-with-me')}`,
    ...contact.map(([k, v]) => `- ${k}: ${v}`),
    `- CV: ${siteUrl()}${CONTACT.cv}`,
    '',
    '## Pages',
    '',
    `- [Home](${url('/')})`,
    `- [Work: every project and design piece](${url('/work')})`,
    `- [Photography](${url('/photography')})`,
    `- [Ecosystem: his ventures](${url('/ecosystem')})`,
    `- [About](${url('/about')})`,
    `- [Work with me](${url('/work-with-me')})`,
    '',
    'All design work shown on this site is by Ndi Brain Webje.',
    '',
  ].join('\n');
}
