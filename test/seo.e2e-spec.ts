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
    expect(en).toContain('<title>Ndi Brain Webje — Graphic Designer &amp; Photographer in Yaoundé, Cameroon</title>');
    const fr = (await request(app.getHttpServer()).get('/?lang=fr')).text;
    expect(fr).toContain('Graphiste &amp; photographe à Yaoundé, Cameroun');
    const person = ld(en)['@graph'].find((n) => n['@type'] === 'Person')!;
    expect(person.alternateName).toContain('NDI BRIAN W.');
    expect(person.address).toMatchObject({ addressLocality: 'Yaoundé', addressCountry: 'CM' });
  });

  it('adds breadcrumbs and the work to project and event pages', async () => {
    const p = ld((await request(app.getHttpServer()).get(`/work/${PROJECTS[0].slug}`)).text)['@graph'];
    expect(p.some((n) => n['@type'] === 'BreadcrumbList')).toBe(true);
    expect(p.some((n) => n['@type'] === 'CreativeWork' && n.name === PROJECTS[0].title)).toBe(true);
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

  it('serves the share image', async () => {
    await request(app.getHttpServer()).get('/img/og.jpg').expect(200).expect('Content-Type', /jpeg/);
  });
});
