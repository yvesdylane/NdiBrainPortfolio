export const LANGS = ['en', 'fr'] as const;
export type Lang = (typeof LANGS)[number];

/** A value given in every supported language. */
export type Localized<T = string> = Record<Lang, T>;

export const LANG_COOKIE = 'lang';

function isLang(value: string | undefined): value is Lang {
  return value !== undefined && (LANGS as readonly string[]).includes(value);
}

/** Reads one cookie from a raw `Cookie` header. */
export function readCookie(header: string | undefined, name: string): string | undefined {
  if (!header) return undefined;
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return undefined;
}

/**
 * Picks the page language. An explicit `?lang=` in the address wins (each
 * language has its own address for search engines and shared links); then
 * the visitor's own choice (the `lang` cookie set by the EN/FR switch); then
 * the first supported language in the browser's `Accept-Language` list, by
 * quality; otherwise English.
 */
export function pickLang(cookieHeader?: string, acceptLanguage?: string, queryLang?: unknown): Lang {
  if (typeof queryLang === 'string' && isLang(queryLang)) return queryLang;
  const chosen = readCookie(cookieHeader, LANG_COOKIE);
  if (isLang(chosen)) return chosen;

  if (acceptLanguage) {
    const ranked = acceptLanguage
      .split(',')
      .map((entry, index) => {
        const [tag, ...params] = entry.trim().split(';');
        const q = params.find((p) => p.trim().startsWith('q='));
        return { base: tag.trim().toLowerCase().split('-')[0], q: q ? Number(q.trim().slice(2)) : 1, index };
      })
      .filter((e) => e.base && !Number.isNaN(e.q) && e.q > 0)
      .sort((a, b) => b.q - a.q || a.index - b.index);
    const match = ranked.find((e) => isLang(e.base));
    if (match) return match.base as Lang;
  }
  return 'en';
}

/** Picks the value for one language. */
export function t<T>(value: Localized<T>, lang: Lang): T {
  return value[lang];
}
