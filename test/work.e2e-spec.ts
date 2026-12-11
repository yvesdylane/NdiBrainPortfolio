import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { PIECES, PROJECTS } from '../src/content/data.js';
import { bootApp } from './app.setup.js';

describe('Work page (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    app = await bootApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it('lists every project, linking to its page', async () => {
    const res = await request(app.getHttpServer()).get('/work').expect(200);
    for (const p of PROJECTS) expect(res.text).toContain(`href="/work/${p.slug}"`);
    expect(res.text).toContain('aria-current="page"');
  });

  it('shows every piece with its details for the viewer', async () => {
    const res = await request(app.getHttpServer()).get('/work').expect(200);
    expect(res.text.match(/\sdata-lb\s/g)).toHaveLength(PIECES.length);
    expect(res.text).toContain(`${PIECES.length} pieces`);
    expect(res.text).toContain('data-lightbox');
    expect(res.text).toContain('data-facts="[[&quot;Client&quot;');
  });

  it('shows real artwork, uncovered, lazily loaded', async () => {
    const res = await request(app.getHttpServer()).get('/work').expect(200);
    expect(res.text.match(/class="tile piece has-img"/g)).toHaveLength(PIECES.length);
    expect(res.text).toContain('/img/work/bold-impact/the-bold-agenda-640.avif 640w');
    expect(res.text).not.toContain('ICT4Africa');
    // Transparent logos get a backing in the grid and in the viewer.
    expect(res.text).toMatch(/class="im fit"[^>]*style="background:#F4F2EE"/);
    expect(res.text).toContain('data-bg="#141414"');
  });

  it('filters by category without JavaScript', async () => {
    const res = await request(app.getHttpServer()).get('/work?category=print').expect(200);
    const printed = PIECES.filter((p) => p.category === 'print').length;
    expect(res.text).toContain(`${printed} pieces`);
    expect(res.text.match(/<li data-cat="[a-z]+" hidden>/g)).toHaveLength(PIECES.length - printed);
    expect(res.text).toMatch(/data-filter="print" aria-current="true"/);
  });

  it('ignores an unknown category', async () => {
    const res = await request(app.getHttpServer()).get('/work?category=%3Cscript%3E').expect(200);
    expect(res.text).toMatch(/data-filter="all" aria-current="true"/);
    expect(res.text).not.toContain('<script>"');
  });

  it('is translated', async () => {
    const res = await request(app.getHttpServer()).get('/work').set('Accept-Language', 'fr').expect(200);
    expect(res.text).toContain('Chaque pièce');
    expect(res.text).toContain(`${PIECES.length} pièces`);
  });
});
