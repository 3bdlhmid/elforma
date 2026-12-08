import type { Locale } from '../data/content';

const base = import.meta.env.BASE_URL;

/** Always ends with a slash so every route resolves under the GitHub Pages base. */
export const basePath = base.endsWith('/') ? base : `${base}/`;

export const url = (slug = ''): string => `${basePath}${slug}`;

/**
 * Every page exists twice: Arabic at the base path and English under `/en/`.
 * Both are statically rendered so crawlers can index each language on its own URL.
 */
export function routesFor(lang: Locale) {
  const prefix = lang === 'en' ? 'en/' : '';

  return {
    home: url(prefix),
    features: url(`${prefix}features/`),
    how: url(`${prefix}how-it-works/`),
    pricing: url(`${prefix}pricing/`),
    trial: url(`${prefix}trial/`),
    faq: `${url(prefix)}#faq`,
  };
}

/** Arabic routes — kept for anything that does not care about the locale. */
export const routes = routesFor('ar');

/** Read the locale back out of a request path. */
export function langFromPath(pathname: string): Locale {
  const rest = pathname.startsWith(basePath) ? pathname.slice(basePath.length) : pathname;
  return rest === 'en' || rest.startsWith('en/') ? 'en' : 'ar';
}

/**
 * The same page in both languages, used for reciprocal `hreflang` links and
 * for the language switch in the navbar.
 */
export function localeAlternates(pathname: string): { ar: string; en: string } {
  const rest = pathname.startsWith(basePath) ? pathname.slice(basePath.length) : pathname;
  const bare = rest.replace(/^en(\/|$)/, '');

  return { ar: url(bare), en: url(`en/${bare}`) };
}

/** Absolute URL for canonical / Open Graph tags. */
export function absoluteUrl(path: string, site: URL | undefined): string {
  return new URL(path, site ?? 'https://elforma.io').href;
}

/**
 * Compare a route against the current pathname, ignoring trailing slashes.
 * Hash links never claim to be the current page.
 */
export function isCurrent(href: string, pathname: string): boolean {
  if (href.includes('#')) return false;
  const strip = (value: string): string => value.split('#')[0].replace(/\/+$/, '');
  return strip(href) === strip(pathname);
}
