import { RenderMode, ServerRoute } from '@angular/ssr';
import { INSIGHTS } from './content/insights';
import { SERVICES } from './content/services';
import { LANGS } from './content/types';
import { PAGE_PATHS } from './i18n/paths';

/** Every page is prerendered to static HTML, in both languages; unknown URLs fall back to the client app. */
export const serverRoutes: ServerRoute[] = [
  ...LANGS.flatMap((lang): ServerRoute[] => [
    {
      path: `${lang}/${PAGE_PATHS.service[lang]}`,
      renderMode: RenderMode.Prerender,
      getPrerenderParams: async () => SERVICES.map((s) => ({ practice: s.practice, id: s.id })),
    },
    {
      path: `${lang}/${PAGE_PATHS.insight[lang]}`,
      renderMode: RenderMode.Prerender,
      getPrerenderParams: async () => INSIGHTS.map((i) => ({ id: i.id })),
    },
  ]),
  { path: '', renderMode: RenderMode.Prerender },
  ...LANGS.map((lang): ServerRoute => ({ path: `${lang}/**`, renderMode: RenderMode.Prerender })),
  { path: '**', renderMode: RenderMode.Client },
];
