const base = import.meta.env.BASE_URL;

/** Always ends with a slash so every route resolves under the GitHub Pages base. */
export const basePath = base.endsWith('/') ? base : `${base}/`;

export const url = (slug = ''): string => `${basePath}${slug}`;

export const routes = {
  home: url(),
  features: url('features/'),
  how: url('how-it-works/'),
  pricing: url('pricing/'),
  trial: url('trial/'),
  faq: `${url()}#faq`,
};

/** Compare a route against the current pathname, ignoring trailing slashes and hash anchors. */
export function isCurrent(href: string, pathname: string): boolean {
  const strip = (value: string): string => value.split('#')[0].replace(/\/+$/, '');
  return strip(href) === strip(pathname);
}
