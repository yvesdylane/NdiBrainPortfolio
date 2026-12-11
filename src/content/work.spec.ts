import { describe, expect, it } from 'vitest';
import { PIECES, PROJECTS } from './data.js';
import { allImages, image } from './images.js';
import { WORK } from './work.js';

/** Images deliberately left off the site (exact duplicates). */
const LEFT_OUT = ['yaje-academy/yaje-2'];

describe('work catalogue', () => {
  const listed = WORK.flatMap((w) => w.lines.map((l) => `${w.client}/${l[0]}`));

  it('points every line at a real image', () => {
    for (const id of listed) expect(() => image(id), id).not.toThrow();
  });

  it('lists every optimised image except the known duplicates', () => {
    const missing = allImages().map((i) => i.id).filter((id) => !listed.includes(id) && !LEFT_OUT.includes(id));
    expect(missing).toEqual([]);
  });

  it('lists each image once', () => {
    expect(new Set(listed).size).toBe(listed.length);
  });

  it('gives each piece a unique slug and leaves photos out of the pieces', () => {
    expect(new Set(PIECES.map((p) => p.slug)).size).toBe(PIECES.length);
    const photos = WORK.flatMap((w) => w.lines.filter((l) => l[3] === 'photo')).length;
    expect(PIECES).toHaveLength(listed.length - photos);
  });

  it('gives every project a real cover and its client’s full set', () => {
    expect(PROJECTS).toHaveLength(7);
    for (const p of PROJECTS) {
      expect(p.cover.img, p.slug).toBeTruthy();
      expect(p.gallery.length, p.slug).toBeGreaterThan(0);
      expect(p.gallery.every((m) => m.img), p.slug).toBe(true);
    }
  });

  it('backs every transparent image that needs it', () => {
    for (const w of WORK) for (const slug of Object.keys(w.backing ?? {})) expect(image(`${w.client}/${slug}`).alpha, slug).toBe(true);
  });
});
