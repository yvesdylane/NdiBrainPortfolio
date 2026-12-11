import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { PROJECTS } from '../src/content/data.js';
import { escapeHtml } from '../src/site/html.js';
import { bootApp } from './app.setup.js';

describe('Project page (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    app = await bootApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it.each(PROJECTS.map((p, i) => [p.slug, p, PROJECTS[(i + 1) % PROJECTS.length]] as const))('renders %s', async (slug, p, next) => {
    const res = await request(app.getHttpServer()).get(`/work/${slug}`).expect(200);
    const year = /^\d{4}$/.test(p.year) ? ` ${p.year}` : '';
    expect(res.text).toContain(`<title>${escapeHtml(`${p.title}${year} — ${p.disciplines.en} | Ndi Brain Webje`)}</title>`);
    expect(res.text).toContain(escapeHtml(p.overview.en));
    // No placeholder text is ever published.
    expect(res.text).not.toMatch(/\[(Add|Ajoutez)/);
    for (const d of p.deliverables.en) expect(res.text).toContain(d);
    expect(res.text).toContain(`href="/work/${next.slug}"`);
    expect(res.text.match(/\sdata-lb\s/g)).toHaveLength(p.gallery.length);
  });

  it('shows the real cover, gallery and large versions in the viewer', async () => {
    const p = PROJECTS.find((x) => x.slug === 'cicfest-uk')!;
    const res = await request(app.getHttpServer()).get('/work/cicfest-uk').expect(200);
    expect(res.text).toContain('srcset="/img/work/cicfest/stage-branding-3-640.avif 640w');
    expect(res.text).toContain('fetchpriority="high"');
    expect(res.text.match(/\sdata-avif="/g)).toHaveLength(p.gallery.length);
    expect(res.text).toContain('data-title="CICFEST UK — Festival stage branding"');
    expect(res.text).toContain('og:image" content="https://ndibrainwebje.com/img/work/cicfest/stage-branding-3-1280.webp"');
  });

  it('shows the case-study parts that are confirmed, and hides the rest', async () => {
    const res = await request(app.getHttpServer()).get('/work/cicfest-uk?lang=en').expect(200);
    expect(res.text).toContain('<title>CICFEST UK 2026 — Event Branding &amp; Visual Campaign | Ndi Brain Webje</title>');
    for (const part of ['Project overview', 'My role', 'Deliverables']) expect(res.text).toContain(`<h2 class="lbl">${part}</h2>`);
    for (const part of ['Challenge', 'Creative approach', 'Outcome']) expect(res.text).not.toContain(`<h2 class="lbl">${part}</h2>`);
  });

  it('lists the featured case studies first, in the brief’s order', async () => {
    const res = await request(app.getHttpServer()).get('/work?lang=en').expect(200);
    const featured = res.text.slice(res.text.indexOf('id="projects-title"'), res.text.indexOf('class="lbl rv more-projects"'));
    const slugs = [...featured.matchAll(/class="tile project-card" href="\/work\/([^"]+)"/g)].map((m) => m[1]);
    expect(slugs).toEqual(['the-ict-university', 'cicfest-uk', 'bold-impact', 'canmua', 'yaje-academy']);
    expect(res.text).toContain('A collection of visual identities, institutional communication projects');
  });

  it('keeps a project without images yet, on placeholders', async () => {
    const res = await request(app.getHttpServer()).get('/work/ict4africa').expect(200);
    expect(res.text).toContain('ICT4Africa');
    expect(res.text).not.toContain('data-avif="');
  });

  it('is translated', async () => {
    const res = await request(app.getHttpServer()).get(`/work/${PROJECTS[0].slug}`).set('Cookie', 'lang=fr').expect(200);
    expect(res.text).toContain('Livrables');
    expect(res.text).toContain(PROJECTS[0].overview.fr);
  });

  it('returns the 404 page for an unknown project', async () => {
    const res = await request(app.getHttpServer()).get('/work/does-not-exist').expect(404);
    expect(res.headers['content-type']).toContain('text/html');
    expect(res.text).toContain('Lost the plot');
  });

  it('returns the 404 page for any unknown address, in French too', async () => {
    const res = await request(app.getHttpServer()).get('/nowhere').set('Accept-Language', 'fr').expect(404);
    expect(res.text).toContain('Page introuvable');
  });
});
