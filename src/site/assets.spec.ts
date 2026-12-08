import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { asset, fingerprint } from './assets.js';

describe('asset', () => {
  it('adds the content fingerprint to the address', () => {
    const expected = fingerprint(readFileSync(join(process.cwd(), 'public', '/css/site.css')));
    expect(asset('/css/site.css')).toBe(`/css/site.css?v=${expected}`);
  });

  it('changes the fingerprint when the content changes', () => {
    expect(fingerprint('a')).not.toBe(fingerprint('b'));
    expect(fingerprint('a')).toHaveLength(10);
  });

  it('still returns an address for a missing file', () => {
    expect(asset('/nope.css')).toMatch(/^\/nope\.css\?v=\d+$/);
  });
});
