#!/usr/bin/env node
/**
 * Turns the original work images into fast, high-quality web images.
 *
 *   originals/<client>/<any/sub/folders>/<file>.(jpg|jpeg|png|webp|tif|tiff)
 *     → public/img/work/<client>/<slug>-<width>.avif   (640, 1280, 2048)
 *     → public/img/work/<client>/<slug>-<width>.webp   (640, 1280 — fallback)
 *     → src/content/images.generated.ts            (sizes, dimensions, blurred preview)
 *
 * Usage: npm run images            (only new or changed originals are processed)
 *        npm run images -- --force (rebuild everything)
 *
 * The originals stay on the computer: `originals/` is git-ignored.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, relative, sep } from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SRC = join(ROOT, 'originals');
const OUT = join(ROOT, 'public', 'img', 'work');
const MANIFEST = join(ROOT, 'src', 'content', 'images.generated.ts');
const CACHE = join(ROOT, 'originals', '.image-cache.json');

const WIDTHS = [640, 1280, 2048];
const WEBP_WIDTHS = [640, 1280];
const AVIF = { quality: 56, effort: 5 };
const WEBP = { quality: 82, effort: 5, smartSubsample: true };
const EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff']);
const FORCE = process.argv.includes('--force');

sharp.cache(false);
sharp.concurrency(2);

/** `CICFEST/Ticket  FLYER 2.png` → `ticket-flyer-2` */
export function slugify(text) {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Photos are encoded like photos; designs (text, flat colour) keep full colour detail. */
function isPhoto(file) {
  return /^(dsc|img|whatsapp|yaje)/i.test(basename(file));
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.name.startsWith('.')) return [];
    return statSync(p).isDirectory() ? walk(p) : EXTENSIONS.has(extname(e.name).toLowerCase()) ? [p] : [];
  });
}

const naturally = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });

async function processOne(file, client, slug) {
  const dir = join(OUT, client);
  mkdirSync(dir, { recursive: true });
  // One decode, normalised: rotated upright, sRGB (CMYK and odd profiles converted).
  const base = sharp(file, { limitInputPixels: false, failOn: 'none' }).rotate().toColourspace('srgb');
  const meta = await sharp(file, { limitInputPixels: false, failOn: 'none' }).metadata();
  const turned = (meta.orientation ?? 1) >= 5;
  const w = turned ? meta.height : meta.width;
  const h = turned ? meta.width : meta.height;
  const alpha = meta.hasAlpha === true;
  const photo = isPhoto(file);

  const widths = WIDTHS.filter((x) => x < w);
  if (widths.length < WIDTHS.length) widths.push(Math.min(w, WIDTHS[WIDTHS.length - 1]));
  const sizes = [...new Set(widths)].sort((a, b) => a - b);

  for (const width of sizes) {
    const resized = base.clone().resize({ width, withoutEnlargement: true, kernel: 'lanczos3' });
    const flat = alpha ? resized : resized.flatten({ background: '#ffffff' });
    await flat
      .clone()
      .avif({ ...AVIF, chromaSubsampling: photo ? '4:2:0' : '4:4:4' })
      .toFile(join(dir, `${slug}-${width}.avif`));
    if (WEBP_WIDTHS.includes(width) || width === sizes[0]) {
      await flat.clone().webp(WEBP).toFile(join(dir, `${slug}-${width}.webp`));
    }
  }

  // A tiny blurred preview, inlined in the page so something shows instantly.
  const tiny = await base
    .clone()
    .resize({ width: 24 })
    .flatten({ background: alpha ? '#f5f5f7' : '#ffffff' })
    .webp({ quality: 40 })
    .toBuffer();

  return {
    id: `${client}/${slug}`,
    client,
    slug,
    file: relative(SRC, file).split(sep).join('/'),
    width: w,
    height: h,
    alpha,
    photo,
    widths: sizes,
    webp: sizes.filter((x) => WEBP_WIDTHS.includes(x) || x === sizes[0]),
    preview: `data:image/webp;base64,${tiny.toString('base64')}`,
    format: meta.format,
  };
}

async function main() {
  if (!existsSync(SRC)) {
    console.error(`No originals found. Put each client's images in originals/<client>/ and run again.`);
    process.exit(1);
  }
  const cache = !FORCE && existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : {};
  const next = {};
  const images = [];
  const clients = readdirSync(SRC, { withFileTypes: true })
    .filter((e) => !e.name.startsWith('.') && statSync(join(SRC, e.name)).isDirectory())
    .map((e) => e.name)
    .sort(naturally);

  let built = 0;
  let skipped = 0;
  for (const folder of clients) {
    const client = slugify(folder);
    const files = walk(join(SRC, folder)).sort(naturally);
    const used = new Set();
    for (const file of files) {
      let slug = slugify(basename(file, extname(file))) || 'image';
      while (used.has(slug)) slug += '-b';
      used.add(slug);
      const st = statSync(file);
      const key = `${client}/${slug}`;
      const stamp = createHash('sha1').update(`${st.size}:${st.mtimeMs}:${JSON.stringify([WIDTHS, WEBP_WIDTHS, AVIF, WEBP])}`).digest('hex');
      const hit = cache[key];
      if (hit && hit.stamp === stamp && existsSync(join(OUT, client, `${slug}-${hit.entry.widths.at(-1)}.avif`))) {
        images.push(hit.entry);
        next[key] = hit;
        skipped++;
        continue;
      }
      const started = Date.now();
      const entry = await processOne(file, client, slug);
      images.push(entry);
      next[key] = { stamp, entry };
      built++;
      console.log(`✓ ${key} ${entry.width}×${entry.height} → ${entry.widths.join('/')} (${((Date.now() - started) / 1000).toFixed(1)}s)`);
    }
  }

  // Remove outputs whose original is gone.
  const keep = new Set(images.flatMap((i) => [...i.widths.map((x) => `${i.slug}-${x}.avif`), ...i.webp.map((x) => `${i.slug}-${x}.webp`)].map((f) => `${i.client}/${f}`)));
  if (existsSync(OUT)) {
    for (const client of readdirSync(OUT)) {
      for (const f of readdirSync(join(OUT, client))) {
        if (!keep.has(`${client}/${f}`)) rmSync(join(OUT, client, f));
      }
    }
  }

  writeFileSync(CACHE, JSON.stringify(next));
  mkdirSync(dirname(MANIFEST), { recursive: true });
  const body = images.map(({ format: _f, ...rest }) => rest);
  writeFileSync(
    MANIFEST,
    `// Generated by scripts/build-images.mjs — do not edit. Run \`npm run images\` after adding originals.\n` +
      `import type { ManagedImage } from './images.js';\n\n` +
      `export const IMAGES: ManagedImage[] = ${JSON.stringify(body, null, 1)};\n`,
  );
  console.log(`\n${built} built, ${skipped} unchanged, ${images.length} images in the manifest.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
