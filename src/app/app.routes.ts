import { Routes } from '@angular/router';
import { LANGS, Lang } from './content/types';
import { Shell } from './layout/shell';
import { DEFAULT_LANG, PAGE_PATHS, PageKey } from './i18n/paths';

const PAGES: Record<PageKey, () => Promise<unknown>> = {
  home: () => import('./pages/home').then((m) => m.HomePage),
  services: () => import('./pages/services').then((m) => m.ServicesPage),
  service: () => import('./pages/service-detail').then((m) => m.ServiceDetailPage),
  process: () => import('./pages/process').then((m) => m.ProcessPage),
  insights: () => import('./pages/insights').then((m) => m.InsightsPage),
  insight: () => import('./pages/insight-detail').then((m) => m.InsightDetailPage),
  about: () => import('./pages/about').then((m) => m.AboutPage),
  contact: () => import('./pages/contact').then((m) => m.ContactPage),
  privacy: () => import('./pages/privacy').then((m) => m.PrivacyPage),
  notFound: () => import('./pages/not-found').then((m) => m.NotFoundPage),
};

function pagesFor(lang: Lang): Routes {
  const routes: Routes = (Object.keys(PAGES) as PageKey[]).map((key) => ({
    path: PAGE_PATHS[key][lang],
    pathMatch: 'full',
    loadComponent: PAGES[key] as never,
    data: { key },
  }));
  routes.push({ path: '**', loadComponent: PAGES.notFound as never, data: { key: 'notFound' } });
  return routes;
}

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: DEFAULT_LANG },
  ...LANGS.map((lang) => ({ path: lang, component: Shell, data: { lang }, children: pagesFor(lang) })),
  { path: '**', redirectTo: `${DEFAULT_LANG}/404` },
];
