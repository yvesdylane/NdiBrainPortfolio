import type { ManagedImage } from '../content/images.js';
import { picture, viewerData } from './layout.js';

const flyer: ManagedImage = {
  id: 'cicfest/vip-table-1',
  client: 'cicfest',
  slug: 'vip-table-1',
  file: 'CICFEST/VIP TABLE 1.jpg',
  width: 2160,
  height: 2700,
  alpha: false,
  photo: false,
  widths: [640, 1280, 2048],
  webp: [640, 1280],
  preview: 'data:image/webp;base64,AAAA',
};

describe('picture', () => {
  it('offers AVIF at every size and WebP as fallback, with real dimensions', () => {
    const out = picture(flyer, { sizes: '50vw', alt: 'VIP tables' }).value;
    expect(out).toContain('<source type="image/avif" srcset="/img/work/cicfest/vip-table-1-640.avif 640w, /img/work/cicfest/vip-table-1-1280.avif 1280w, /img/work/cicfest/vip-table-1-2048.avif 2048w" sizes="50vw">');
    expect(out).toContain('<source type="image/webp" srcset="/img/work/cicfest/vip-table-1-640.webp 640w, /img/work/cicfest/vip-table-1-1280.webp 1280w" sizes="50vw">');
    expect(out).toContain('src="/img/work/cicfest/vip-table-1-1280.webp" width="2160" height="2700" alt="VIP tables"');
  });

  it('is lazy by default and shows the blurred preview meanwhile', () => {
    const out = picture(flyer).value;
    expect(out).toContain('loading="lazy"');
    expect(out).toContain('background:url(data:image/webp;base64,AAAA) center/cover no-repeat');
  });

  it('loads covers first when asked', () => {
    expect(picture(flyer, { eager: true }).value).toContain('loading="eager" fetchpriority="high"');
  });

  it('skips the preview behind transparent logos', () => {
    expect(picture({ ...flyer, alpha: true }).value).not.toContain('background:url(');
  });

  it('gives the viewer the large sizes', () => {
    const out = viewerData(flyer).value;
    expect(out).toContain('data-avif="/img/work/cicfest/vip-table-1-640.avif 640w, ');
    expect(out).toContain('data-src="/img/work/cicfest/vip-table-1-1280.webp"');
    expect(out).toContain('data-w="2160" data-h="2700"');
  });
});
