import { Controller, Get, Header } from '@nestjs/common';
import { EVENTS, PROJECTS } from '../content/data.js';
import { escapeHtml } from '../site/html.js';
import { LANGS } from '../site/i18n.js';
import { pageUrl, siteUrl } from '../site/seo.js';

/** Every indexable page, by path. */
export function sitemapPaths(): { path: string; priority: string }[] {
  return [
    { path: '/', priority: '1.0' },
    { path: '/work', priority: '0.9' },
    { path: '/work-with-me', priority: '0.9' },
    { path: '/about', priority: '0.8' },
    { path: '/photography', priority: '0.8' },
    { path: '/ecosystem', priority: '0.7' },
    ...PROJECTS.map((p) => ({ path: `/work/${p.slug}`, priority: '0.7' })),
    ...EVENTS.map((e) => ({ path: `/photography/${e.slug}`, priority: '0.6' })),
  ];
}

@Controller()
export class SeoController {
  @Get('robots.txt')
  @Header('Content-Type', 'text/plain; charset=utf-8')
  robots(): string {
    return ['User-agent: *', 'Allow: /', 'Disallow: /*?sent=', '', `Sitemap: ${siteUrl()}/sitemap.xml`, ''].join('\n');
  }

  /** Each page in each language, with its language alternates (hreflang). */
  @Get('sitemap.xml')
  @Header('Content-Type', 'application/xml; charset=utf-8')
  sitemap(): string {
    const alternates = (path: string) =>
      LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${escapeHtml(pageUrl(path, l))}"/>`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(pageUrl(path))}"/>`)
        .join('\n');
    const urls = sitemapPaths().flatMap(({ path, priority }) =>
      LANGS.map(
        (l) => `  <url>\n    <loc>${escapeHtml(pageUrl(path, l))}</loc>\n${alternates(path)}\n    <priority>${priority}</priority>\n  </url>`,
      ),
    );
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  }
}
