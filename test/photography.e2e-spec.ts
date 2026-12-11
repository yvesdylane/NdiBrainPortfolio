import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { EVENTS } from '../src/content/data.js';
import { escapeHtml } from '../src/site/html.js';
import { bootApp } from './app.setup.js';

describe('Photography page (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    app = await bootApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it('lists every event, linking to its page', async () => {
    const res = await request(app.getHttpServer()).get('/photography').expect(200);
    for (const e of EVENTS) {
      expect(res.text).toContain(`href="/photography/${e.slug}"`);
      expect(res.text).toContain(escapeHtml(e.title.en));
      expect(res.text).toContain(`${e.photos.length} photos`);
    }
    expect(res.text).toContain('Behind the lens');
    expect(res.text).toMatch(/href="\/photography" aria-current="page"/);
  });

  it('presents photography as part of the practice, in the owner’s words', async () => {
    const res = await request(app.getHttpServer()).get('/photography?lang=en').expect(200);
    expect(res.text).toContain('Moments captured.');
    expect(res.text).toContain('Stories preserved.');
    expect(res.text).toContain('Photography is another dimension of my creative practice.');
  });

  it('is translated', async () => {
    const res = await request(app.getHttpServer()).get('/photography').set('Accept-Language', 'fr-CA').expect(200);
    expect(res.text).toContain('Derrière l’objectif');
    expect(res.text).toContain(escapeHtml(EVENTS[0].title.fr));
  });
});
