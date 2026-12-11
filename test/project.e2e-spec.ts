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
    expect(res.text).toContain(`<title>${escapeHtml(p.title)} — Graphic Design by Ndi Brain Webje, Yaoundé</title>`);
    expect(res.text).toContain(p.overview.en);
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

  it('keeps a project without images yet, on placeholders', async () => {
    const res = await request(app.getHttpServer()).get('/work/ict4africa').expect(200);
    expect(res.text).toContain('ICT4Africa');
    expect(res.text).not.toContain('data-avif="');
  });

  it('is translated', async () => {
    const res = await request(app.getHttpServer()).get(`/work/${PROJECTS[0].slug}`).set('Cookie', 'lang=fr').expect(200);
    expect(res.text).toContain('Ce que j’ai réalisé');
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
