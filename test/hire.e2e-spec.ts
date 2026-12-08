import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { SERVICES } from '../src/content/data.js';
import { escapeHtml } from '../src/site/html.js';
import { bootApp } from './app.setup.js';

describe('Work with me page (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    app = await bootApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it('lists every service and shows the form', async () => {
    const res = await request(app.getHttpServer()).get('/work-with-me').expect(200);
    for (const s of SERVICES) expect(res.text).toContain(escapeHtml(s.title.en));
    expect(res.text).toContain('<form class="form-card" method="post"');
    expect(res.text).toMatch(/href="\/work-with-me" aria-current="page"/);
    expect(res.text).not.toContain('id="contact"');
  });

  it('accepts a valid enquiry and redirects to the thank-you state', async () => {
    await request(app.getHttpServer())
      .post('/work-with-me')
      .type('form')
      .send({ name: 'Ada', email: 'ada@example.com', service: SERVICES[0].title.en, timeline: 'month', message: 'A new logo for our school.' })
      .expect(303)
      .expect('Location', '/work-with-me?sent=1#enquiry');
    const res = await request(app.getHttpServer()).get('/work-with-me?sent=1').expect(200);
    expect(res.text).toContain('Thank you — your enquiry is in.');
    expect(res.text).not.toContain('<form class="form-card"');
  });

  it('re-shows the form with the input and errors', async () => {
    const res = await request(app.getHttpServer())
      .post('/work-with-me')
      .set('Accept-Language', 'fr')
      .type('form')
      .send({ name: '<b>Ada</b>', email: 'nope', message: 'hi' })
      .expect(400);
    expect(res.text).toContain('Merci de vérifier les champs signalés.');
    expect(res.text).toContain('Merci d’indiquer une adresse email valide.');
    expect(res.text).toContain('value="&lt;b&gt;Ada&lt;/b&gt;"');
    expect(res.text).toContain('aria-invalid="true" aria-describedby="e-email"');
  });

  it('quietly drops bot submissions', async () => {
    await request(app.getHttpServer())
      .post('/work-with-me')
      .type('form')
      .send({ name: 'Bot', email: 'bot@spam.io', message: 'Buy followers now!!', website: 'spam' })
      .expect(303);
  });
});
