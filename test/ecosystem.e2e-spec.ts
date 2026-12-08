import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { VENTURES } from '../src/content/data.js';
import { bootApp } from './app.setup.js';

describe('Ecosystem page (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    app = await bootApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it('shows the hub and a panel for every venture', async () => {
    const res = await request(app.getHttpServer()).get('/ecosystem').expect(200);
    for (const v of VENTURES) {
      expect(res.text).toContain(v.name);
      expect(res.text).toContain(v.text.en);
    }
    expect(res.text).toContain('/img/graphfix-banner.jpg');
    expect(res.text).toContain('Graphic Design Fellowship');
    expect(res.text).toMatch(/href="\/ecosystem" aria-current="page"/);
  });

  it('is translated', async () => {
    const res = await request(app.getHttpServer()).get('/ecosystem').set('Accept-Language', 'fr').expect(200);
    expect(res.text).toContain('Tout ce que je construis revient à une seule vision.');
    expect(res.text).toContain(VENTURES[0].text.fr);
  });
});
