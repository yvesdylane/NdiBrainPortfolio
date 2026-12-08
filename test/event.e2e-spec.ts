import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { EVENTS } from '../src/content/data.js';
import { escapeHtml } from '../src/site/html.js';
import { bootApp } from './app.setup.js';

describe('Event page (e2e)', () => {
  let app: NestExpressApplication;
  const e = EVENTS[0];

  beforeAll(async () => {
    app = await bootApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it('renders the story, details, photos and credits', async () => {
    const res = await request(app.getHttpServer()).get(`/photography/${e.slug}`).expect(200);
    expect(res.text).toContain(escapeHtml(e.title.en));
    expect(res.text).toContain(escapeHtml(e.story.en[0]));
    expect(res.text.match(/\sdata-lb\s/g)).toHaveLength(e.photos.length);
    expect(res.text).toContain(`${e.photos.length} photos`);
    for (const c of e.credits) expect(res.text).toContain(escapeHtml(c.name));
    expect(res.text).toMatch(/href="\/photography" aria-current="page"/);
  });

  it('filters by moment without JavaScript', async () => {
    const m = e.moments[1];
    const n = e.photos.filter((p) => p.moment === m.key).length;
    const res = await request(app.getHttpServer()).get(`/photography/${e.slug}?moment=${m.key}`).expect(200);
    expect(res.text).toContain(`<p class="lbl" data-count aria-live="polite">${n} photos</p>`);
    expect(res.text.match(/<li data-cat="[a-z]+" hidden>/g)).toHaveLength(e.photos.length - n);
  });

  it('is translated', async () => {
    const res = await request(app.getHttpServer()).get(`/photography/${e.slug}`).set('Cookie', 'lang=fr').expect(200);
    expect(res.text).toContain('Ce qui a été couvert');
    expect(res.text).toContain(escapeHtml(e.story.fr[1]));
  });

  it('returns 404 for an unknown event', async () => {
    await request(app.getHttpServer()).get('/photography/nope').expect(404);
  });
});
