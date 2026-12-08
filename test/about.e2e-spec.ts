import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { EXPERIENCE } from '../src/content/data.js';
import { escapeHtml } from '../src/site/html.js';
import { bootApp } from './app.setup.js';

describe('About page (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    app = await bootApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it('tells the story and lists every role', async () => {
    const res = await request(app.getHttpServer()).get('/about').expect(200);
    expect(res.text).toContain('Behind the');
    for (const e of EXPERIENCE) {
      expect(res.text).toContain(escapeHtml(e.org));
      expect(res.text).toContain(escapeHtml(e.role.en));
    }
    expect(res.text).toContain('href="/files/ndi-brain-webje-cv.pdf" download');
    expect(res.text).toMatch(/href="\/about" aria-current="page"/);
  });

  it('is translated', async () => {
    const res = await request(app.getHttpServer()).get('/about').set('Cookie', 'lang=fr').expect(200);
    expect(res.text).toContain('Derrière la');
    expect(res.text).toContain(escapeHtml(EXPERIENCE[0].role.fr));
  });

  it('serves the CV as a PDF', async () => {
    await request(app.getHttpServer()).get('/files/ndi-brain-webje-cv.pdf').expect(200).expect('Content-Type', /pdf/);
  });
});
