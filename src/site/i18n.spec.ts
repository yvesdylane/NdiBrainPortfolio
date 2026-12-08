import { pickLang, readCookie } from './i18n.js';

describe('pickLang', () => {
  it('defaults to English', () => {
    expect(pickLang()).toBe('en');
    expect(pickLang(undefined, 'de-DE,de;q=0.9')).toBe('en');
  });

  it('follows the browser language', () => {
    expect(pickLang(undefined, 'fr-FR,fr;q=0.9,en;q=0.8')).toBe('fr');
    expect(pickLang(undefined, 'en-GB,en;q=0.9,fr;q=0.8')).toBe('en');
  });

  it('ranks by quality, not by order', () => {
    expect(pickLang(undefined, 'en;q=0.4,fr;q=0.9')).toBe('fr');
  });

  it('skips unsupported and refused languages', () => {
    expect(pickLang(undefined, 'de,fr;q=0.5')).toBe('fr');
    expect(pickLang(undefined, 'fr;q=0,en;q=0.5')).toBe('en');
  });

  it('lets the visitor choice (cookie) win', () => {
    expect(pickLang('theme=dark; lang=fr', 'en-US')).toBe('fr');
    expect(pickLang('lang=en', 'fr-FR')).toBe('en');
  });

  it('lets ?lang= in the address win over everything', () => {
    expect(pickLang('lang=en', 'en-US', 'fr')).toBe('fr');
    expect(pickLang('lang=fr', 'fr', 'en')).toBe('en');
    expect(pickLang(undefined, 'fr', 'xx')).toBe('fr');
    expect(pickLang(undefined, 'fr', ['en'])).toBe('fr');
  });

  it('ignores an unknown cookie value', () => {
    expect(pickLang('lang=xx', 'fr')).toBe('fr');
  });
});

describe('readCookie', () => {
  it('reads one value', () => {
    expect(readCookie('a=1; b=two%20words', 'b')).toBe('two words');
    expect(readCookie('a=1', 'b')).toBeUndefined();
    expect(readCookie(undefined, 'a')).toBeUndefined();
  });
});
