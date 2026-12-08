import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const cache = new Map<string, string>();

/** A short fingerprint of a file's content, or a fallback when it cannot be read. */
export function fingerprint(content: Buffer | string): string {
  return createHash('sha1').update(content).digest('hex').slice(0, 10);
}

/**
 * The address of a file under `public/` with its content fingerprint
 * (`/css/site.css?v=1a2b3c4d5e`). Browsers may cache it for a long time,
 * because any change to the file gives it a new address. Computed once per
 * server start.
 */
export function asset(path: string): string {
  let url = cache.get(path);
  if (!url) {
    let version: string;
    try {
      version = fingerprint(readFileSync(join(process.cwd(), 'public', path)));
    } catch {
      version = String(Date.now());
    }
    url = `${path}?v=${version}`;
    cache.set(path, url);
  }
  return url;
}
