import { L10n, LANGS, Lang } from '../content/types';

/** Every page of the site. Detail pages take parameters. */
export type PageKey =
  | 'home'
  | 'services'
  | 'service'
  | 'process'
  | 'insights'
  | 'insight'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'notFound';

export type PageParams = Readonly<Record<string, string>>;

/** Localised path of each page under `/<lang>/`. `:name` segments are parameters. */
export const PAGE_PATHS: Readonly<Record<PageKey, L10n>> = {
  home: { es: '', en: '' },
  services: { es: 'servicios', en: 'services' },
  service: { es: 'servicios/:practice/:id', en: 'services/:practice/:id' },
  process: { es: 'como-trabajamos', en: 'how-we-work' },
  insights: { es: 'articulos', en: 'insights' },
  insight: { es: 'articulos/:id', en: 'insights/:id' },
  about: { es: 'sobre-certare', en: 'about' },
  contact: { es: 'contacto', en: 'contact' },
  privacy: { es: 'privacidad', en: 'privacy' },
  notFound: { es: '404', en: '404' },
};

export const DEFAULT_LANG: Lang = 'es';

export function isLang(value: string | null | undefined): value is Lang {
  return !!value && (LANGS as readonly string[]).includes(value);
}

export function otherLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es';
}

/** Absolute path of a page, e.g. `href('es', 'service', { practice: 'ai', id: 'llm-integration' })`. */
export function href(lang: Lang, key: PageKey, params: PageParams = {}): string {
  const path = PAGE_PATHS[key][lang].replace(/:(\w+)/g, (_, name: string) => {
    const value = params[name];
    if (value === undefined) throw new Error(`Missing parameter "${name}" for page "${key}"`);
    return encodeURIComponent(value);
  });
  return path ? `/${lang}/${path}` : `/${lang}`;
}
