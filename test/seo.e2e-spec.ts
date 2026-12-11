import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { EVENTS, PROJECTS } from '../src/content/data.js';
import { sitemapPaths } from '../src/pages/seo.controller.js';
import { bootApp } from './app.setup.js';

const SITE = 'https://ndibrainwebje.com';
const PAGES = sitemapPaths().map((p) => p.path);

function ld(html: string): { '@graph': Record<string, unknown>[] } {
  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  expect(m).not.toBeNull();
  return JSON.parse(m![1]);
}

describe('SEO (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    delete process.env.SITE_URL;
    app = await bootApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it.each(PAGES)('%s has a unique title, description, canonical, hreflang, social tags and structured data', async (path) => {
    const res = await request(app.getHttpServer()).get(`${path}?lang=fr`).expect(200);
    const t = res.text;
    expect(t).toContain('<html lang="fr"');
    expect(t).toContain(`<link rel="canonical" href="${SITE}${path}?lang=fr">`);
    expect(t).toContain(`<link rel="alternate" hreflang="en" href="${SITE}${path}?lang=en">`);
    expect(t).toContain(`<link rel="alternate" hreflang="fr" href="${SITE}${path}?lang=fr">`);
    expect(t).toContain(`<link rel="alternate" hreflang="x-default" href="${SITE}${path}">`);
    expect(t).toMatch(/<meta property="og:title" content="[^"]+">/);
    expect(t).toContain('<meta property="og:locale" content="fr_FR">');
    expect(t).toContain('<meta name="twitter:card" content="summary_large_image">');
    expect(t).toContain('index, follow');
    const graph = ld(t)['@graph'];
    expect(graph.some((n) => n['@type'] === 'Person' && n.name === 'Ndi Brain Webje')).toBe(true);
    expect(graph.some((n) => n['@type'] === 'ProfessionalService')).toBe(true);
  });

  it('gives every page its own title and description', async () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const path of PAGES) {
      const t = (await request(app.getHttpServer()).get(path)).text;
      titles.add(t.match(/<title>([^<]+)<\/title>/)![1]);
      descriptions.add(t.match(/<meta name="description" content="([^"]+)">/)![1]);
    }
    expect(titles.size).toBe(PAGES.length);
    expect(descriptions.size).toBe(PAGES.length);
  });

  it('puts the name, the job and the place in the home page title and structured data', async () => {
    const en = (await request(app.getHttpServer()).get('/?lang=en')).text;
    expect(en).toContain('<title>Ndi Brain Webje | Graphic Designer &amp; Visual Communicator</title>');
    expect(en).toContain('content="Ndi Brain Webje is a Cameroonian graphic designer, visual communicator and creative entrepreneur');
    const fr = (await request(app.getHttpServer()).get('/?lang=fr')).text;
    expect(fr).toContain('<title>Ndi Brain Webje | Graphiste &amp; communicant visuel</title>');
    const person = ld(en)['@graph'].find((n) => n['@type'] === 'Person')!;
    expect(person.alternateName).toContain('NDI BRIAN W.');
    expect(person.address).toMatchObject({ addressLocality: 'Yaoundé', addressCountry: 'CM' });
  });

  it('adds breadcrumbs and the work to project and event pages', async () => {
    const p = ld((await request(app.getHttpServer()).get(`/work/${PROJECTS[0].slug}`)).text)['@graph'];
    expect(p.some((n) => n['@type'] === 'BreadcrumbList')).toBe(true);
    expect(p.some((n) => n['@type'] === 'CreativeWork' && String(n.name).startsWith(PROJECTS[0].title))).toBe(true);
    const e = ld((await request(app.getHttpServer()).get(`/photography/${EVENTS[0].slug}`)).text)['@graph'];
    expect(e.some((n) => n['@type'] === 'ImageGallery')).toBe(true);
  });

  it('keeps the 404 and the thank-you state out of search results', async () => {
    const nf = await request(app.getHttpServer()).get('/nope').expect(404);
    expect(nf.text).toContain('<meta name="robots" content="noindex, follow">');
    const sent = await request(app.getHttpServer()).get('/work-with-me?sent=1').expect(200);
    expect(sent.text).toContain('<meta name="robots" content="noindex, follow">');
  });

  it('points filtered gallery addresses to the main page', async () => {
    const res = await request(app.getHttpServer()).get('/work?category=print&lang=en').expect(200);
    expect(res.text).toContain(`<link rel="canonical" href="${SITE}/work?lang=en">`);
  });

  it('serves robots.txt with the sitemap', async () => {
    const res = await request(app.getHttpServer()).get('/robots.txt').expect(200).expect('Content-Type', /text\/plain/);
    expect(res.text).toContain('Allow: /');
    expect(res.text).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  });

  it('lists every page in both languages in the sitemap', async () => {
    const res = await request(app.getHttpServer()).get('/sitemap.xml').expect(200).expect('Content-Type', /xml/);
    expect(res.text.match(/<url>/g)).toHaveLength(PAGES.length * 2);
    for (const path of PAGES) {
      expect(res.text).toContain(`<loc>${SITE}${path}?lang=en</loc>`);
      expect(res.text).toContain(`<loc>${SITE}${path}?lang=fr</loc>`);
    }
    expect(res.text).toContain('hreflang="x-default"');
  });

  it('credits him on every work image, in both languages', async () => {
    const en = await request(app.getHttpServer()).get('/work/cicfest-uk?lang=en').expect(200);
    expect(en.text).toContain('alt="Design by Ndi Brain Webje for CICFEST UK (2026): Festival stage branding"');
    const fr = await request(app.getHttpServer()).get('/work/cicfest-uk?lang=fr').expect(200);
    expect(fr.text).toContain('alt="Design de Ndi Brain Webje pour CICFEST UK (2026) : Habillage de la scène du festival"');
    const gala = await request(app.getHttpServer()).get('/work/intellibra-pink-gala?lang=en').expect(200);
    expect(gala.text).toContain('alt="Photo by Ndi Brain Webje at the Intellibra Pink Gala 2025, Yaoundé: Speech"');
    const work = await request(app.getHttpServer()).get('/work?lang=en').expect(200);
    const alts = [...work.text.matchAll(/<img class="im[^"]*" [^>]*alt="([^"]*)"/g)].map((m) => m[1]);
    expect(alts.length).toBeGreaterThan(100);
    expect(alts.every((a) => a.includes('Ndi Brain Webje'))).toBe(true);
  });

  it('describes each project image as his, with credit and copyright', async () => {
    const res = await request(app.getHttpServer()).get('/work/bold-impact?lang=en').expect(200);
    const work = ld(res.text)['@graph'].find((n) => n['@type'] === 'CreativeWork') as { associatedMedia: Record<string, unknown>[]; sourceOrganization: { name: string } };
    const p = PROJECTS.find((x) => x.slug === 'bold-impact')!;
    expect(work.associatedMedia).toHaveLength(p.gallery.length);
    expect(work.associatedMedia[0]).toMatchObject({
      '@type': 'ImageObject',
      contentUrl: `${SITE}/img/work/bold-impact/logo-on-the-builiding-mockup-1-1280.webp`,
      creditText: 'Ndi Brain Webje',
      copyrightNotice: '© Ndi Brain Webje',
      creator: { '@id': `${SITE}/#person` },
    });
    expect(work.sourceOrganization.name).toBe('BOLD Impact');
  });

  it('answers the key questions about him on the About page, as FAQ data too', async () => {
    const res = await request(app.getHttpServer()).get('/about?lang=en').expect(200);
    expect(res.text).toContain('<dt>What should you know about my work?</dt>');
    expect(res.text).toContain('<dt>Who have I worked with?</dt>');
    // First person throughout the visible page (owner’s brief §02).
    const qa = res.text.slice(res.text.indexOf('id="qa-title"'), res.text.indexOf('id="contact-title"'));
    expect(qa).not.toMatch(/\b(He|His|he|his)\b/);
    const faq = ld(res.text)['@graph'].find((n) => n['@type'] === 'FAQPage') as { mainEntity: { name: string }[] };
    expect(faq.mainEntity.map((q) => q.name)).toContain('What do I specialise in?');
  });

  it('lists every work image under its page in the sitemap', async () => {
    const res = await request(app.getHttpServer()).get('/sitemap.xml').expect(200);
    expect(res.text).toContain('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"');
    expect(res.text).toContain(`<image:loc>${SITE}/img/work/cicfest/stage-branding-3-1280.webp</image:loc>`);
    const images = new Set([...res.text.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((m) => m[1]));
    const gallery = new Set(PROJECTS.flatMap((p) => p.gallery.filter((m) => m.img).map((m) => m.img)));
    expect([...images].filter((u) => u.includes('/img/work/')).length).toBe(gallery.size);
  });

  it('serves llms.txt for AI assistants and welcomes their crawlers', async () => {
    const llms = await request(app.getHttpServer()).get('/llms.txt').expect(200);
    expect(llms.headers['content-type']).toContain('text/plain');
    expect(llms.text.startsWith('# Ndi Brain Webje (NDI BRIAN W.)')).toBe(true);
    expect(llms.text).toContain('Yaoundé, Cameroon');
    expect(llms.text).toContain(`[CICFEST UK](${SITE}/work/cicfest-uk)`);
    expect(llms.text).toContain('### Who is Ndi Brain Webje?');
    const robots = await request(app.getHttpServer()).get('/robots.txt').expect(200);
    for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) expect(robots.text).toContain(`User-agent: ${bot}\nAllow: /`);
  });

  it('links his real profiles everywhere and ties them to him', async () => {
    const res = await request(app.getHttpServer()).get('/?lang=en').expect(200);
    for (const href of ['https://wa.me/qr/FR5PYRUVNCESD1', 'https://www.instagram.com/b_graphfix_concepts/', 'https://www.facebook.com/ndi.brain.1/', 'https://www.linkedin.com/in/ndi-brain-w-1289a9268/', 'https://www.tiktok.com/@b.graphfix', 'https://bgraphfix.pixieset.com/bgraphfixdesigns/']) {
      expect(res.text).toContain(`href="${href}" target="_blank" rel="noopener me"`);
    }
    expect(res.text).not.toContain('href="#"');
    // Facebook is his main network: a contact button, and first in the footer and his profile links.
    expect(res.text).toContain('class="btn s lg" href="https://www.facebook.com/ndi.brain.1/"');
    expect(res.text.indexOf('>Facebook<')).toBeLessThan(res.text.indexOf('>Instagram<'));
    expect(res.text).toContain('href="mailto:ndibrain22@gmail.com"');
    const person = ld(res.text)['@graph'].find((n) => n['@type'] === 'Person') as { sameAs: string[]; alternateName: string[] };
    expect(person.sameAs).toEqual(expect.arrayContaining(['https://www.linkedin.com/in/ndi-brain-w-1289a9268/', 'https://www.tiktok.com/@b.graphfix']));
    expect(person.alternateName).toContain('B GraphFix');
    expect(person.sameAs[0]).toBe('https://www.facebook.com/ndi.brain.1/');
    expect((person as unknown as { email: string }).email).toBe('ndibrain22@gmail.com');
    const llms = await request(app.getHttpServer()).get('/llms.txt').expect(200);
    expect(llms.text).toContain('- LinkedIn: https://www.linkedin.com/in/ndi-brain-w-1289a9268/');
    expect(llms.text).toContain('- Email: ndibrain22@gmail.com');
  });

  it('never publishes placeholder text, on any page, in either language', async () => {
    for (const path of PAGES) {
      for (const lang of ['en', 'fr']) {
        const res = await request(app.getHttpServer()).get(`${path}?lang=${lang}`).expect(200);
        expect(res.text, `${path} ${lang}`).not.toMatch(/\[(Add|Ajout)/);
        expect(res.text, `${path} ${lang}`).not.toMatch(/&amp; I print/i);
      }
    }
  });

  it('serves the share image', async () => {
    await request(app.getHttpServer()).get('/img/og.jpg').expect(200).expect('Content-Type', /jpeg/);
  });
});
