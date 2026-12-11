import { IMAGES } from './images.generated.js';

/** One work image produced by `npm run images` (scripts/build-images.mjs). */
export interface ManagedImage {
  /** `<client>/<slug>` */
  id: string;
  client: string;
  slug: string;
  /** Path of the original under originals/ (for reference only). */
  file: string;
  width: number;
  height: number;
  alpha: boolean;
  photo: boolean;
  /** AVIF widths available (ascending). */
  widths: number[];
  /** WebP widths available (fallback for older browsers). */
  webp: number[];
  /** Tiny blurred preview as a data: URL, shown while the real image loads. */
  preview: string;
}

const BY_ID = new Map(IMAGES.map((i) => [i.id, i]));

/** An image by id; throws when the id is unknown so mistakes show up in tests. */
export function image(id: string): ManagedImage {
  const found = BY_ID.get(id);
  if (!found) throw new Error(`Unknown image "${id}". Run \`npm run images\` and check the id.`);
  return found;
}

/** Every image of one client, in folder order. */
export function imagesOf(client: string): ManagedImage[] {
  return IMAGES.filter((i) => i.client === client);
}

export function allImages(): ManagedImage[] {
  return IMAGES;
}

export const url = (img: ManagedImage, width: number, ext: 'avif' | 'webp') => `/img/work/${img.client}/${img.slug}-${width}.${ext}`;
export const srcset = (img: ManagedImage, ext: 'avif' | 'webp') =>
  (ext === 'avif' ? img.widths : img.webp).map((w) => `${url(img, w, ext)} ${w}w`).join(', ');

/** Image for link previews and structured data: the largest WebP (up to 1280 px). */
export const shareImage = (id: string) => {
  const img = image(id);
  return url(img, img.webp[img.webp.length - 1], 'webp');
};
