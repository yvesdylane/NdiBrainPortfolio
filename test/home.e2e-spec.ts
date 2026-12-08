import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { bootApp } from './app.setup.js';

describe('Home page (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    app = await bootApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it('renders in English by default', async () => {
    const res = await request(app.getHttpServer()).get('/').expect(200);
    expect(res.headers['content-type']).toContain('text/html');
    expect(res.text).toContain('<html lang="en"');
    expect(res.text).toContain('GOD IS THE GREATEST DESIGNER.');
    expect(res.text).toContain('Two ways I work');
    expect(res.text).toContain('href="/work/the-ict-university"');
  });

  it('follows the browser language', async () => {
    const res = await request(app.getHttpServer()).get('/').set('Accept-Language', 'fr-FR,fr;q=0.9').expect(200);
    expect(res.text).toContain('<html lang="fr"');
    expect(res.text).toContain('Deux façons de créer');
  });

  it('lets the language switch win over the browser', async () => {
    const res = await request(app.getHttpServer()).get('/').set('Accept-Language', 'fr').set('Cookie', 'lang=en').expect(200);
    expect(res.text).toContain('<html lang="en"');
  });

  it('has the shared layout: menu, contact block, footer', async () => {
    const res = await request(app.getHttpServer()).get('/').expect(200);
    expect(res.text).toContain('href="/work-with-me"');
    expect(res.text).toContain('data-theme-toggle');
    expect(res.text).toContain('data-lang-toggle="fr"');
    expect(res.text).toContain('id="contact"');
    expect(res.text).toContain('class="wordmark"');
    expect(res.text.match(/<h1[ >]/g)).toHaveLength(1);
  });

  it('has the living doodles and the pointer field', async () => {
    const res = await request(app.getHttpServer()).get('/').expect(200);
    expect(res.text).toContain('data-field');
    expect(res.text.match(/class="dg acc star"/g)).toHaveLength(3);
    expect(res.text.match(/class="dg( acc)? loop"/g)).toHaveLength(3);
    expect(res.text).toContain('class="dg acc dots"');
    expect(res.text.match(/<g class="push">/g)?.length).toBeGreaterThanOrEqual(12);
  });

  it('gives the custom cursor its words in both languages', async () => {
    const en = await request(app.getHttpServer()).get('/').expect(200);
    expect(en.text).toContain('data-c-view="View" data-c-open="Open" data-c-zoom="Zoom" data-c-next="Next"');
    const fr = await request(app.getHttpServer()).get('/').set('Cookie', 'lang=fr').expect(200);
    expect(fr.text).toContain('data-c-view="Voir" data-c-open="Ouvrir" data-c-zoom="Agrandir" data-c-next="Suivant"');
  });

  it('links fingerprinted styles and scripts, so updates are never stuck in a cache', async () => {
    const res = await request(app.getHttpServer()).get('/').expect(200);
    const css = res.text.match(/href="(\/css\/site\.css\?v=[0-9a-f]{10})"/)?.[1];
    const js = res.text.match(/src="(\/js\/site\.js\?v=[0-9a-f]{10})"/)?.[1];
    expect(css).toBeDefined();
    expect(js).toBeDefined();
    await request(app.getHttpServer()).get(css!).expect(200).expect('Content-Type', /css/);
    await request(app.getHttpServer()).get(js!).expect(200).expect('Content-Type', /javascript/);
  });

  it('serves the stylesheet, script and images', async () => {
    await request(app.getHttpServer()).get('/css/site.css').expect(200).expect('Content-Type', /css/);
    await request(app.getHttpServer()).get('/js/site.js').expect(200).expect('Content-Type', /javascript/);
    await request(app.getHttpServer()).get('/img/portrait-light.jpg').expect(200);
    await request(app.getHttpServer()).get('/files/ndi-brain-webje-cv.pdf').expect(200);
  });
});
