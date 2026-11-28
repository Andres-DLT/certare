import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../config';
import { LANGS, Lang } from '../content/types';
import { DEFAULT_LANG, PageKey, PageParams, href, otherLang } from './paths';

export interface PageInfo {
  readonly key: PageKey;
  readonly params?: PageParams;
  /** Page title without the brand; the home page passes the full title. */
  readonly title: string;
  readonly description: string;
  readonly noindex?: boolean;
}

/** Current language and page: drives the language switch, the document title, meta tags and hreflang links. */
@Injectable({ providedIn: 'root' })
export class PageService {
  private readonly document = inject(DOCUMENT);
  private readonly titleService = inject(Title);
  private readonly meta = inject(Meta);

  readonly lang = signal<Lang>(DEFAULT_LANG);
  private readonly page = signal<PageInfo>({ key: 'home', title: '', description: '' });

  /** Same page in the other language. */
  readonly alternateHref = computed(() => {
    const { key, params } = this.page();
    return href(otherLang(this.lang()), key, params);
  });

  setLang(lang: Lang): void {
    this.lang.set(lang);
    this.document.documentElement.lang = lang;
  }

  set(info: PageInfo): void {
    this.page.set(info);
    const lang = this.lang();
    const fullTitle = info.key === 'home' ? info.title : `${info.title} · Certare`;
    this.titleService.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: info.description });
    this.meta.updateTag({ name: 'robots', content: info.noindex ? 'noindex' : 'index, follow' });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: info.description });
    this.meta.updateTag({ property: 'og:locale', content: lang === 'es' ? 'es_MX' : 'en_US' });

    const head = this.document.head;
    head.querySelectorAll('link[data-page-link]').forEach((el) => el.remove());
    if (info.noindex) return;
    const url = (l: Lang) => SITE.url + href(l, info.key, info.params);
    this.meta.updateTag({ property: 'og:url', content: url(lang) });
    this.addLink({ rel: 'canonical', href: url(lang) });
    for (const l of LANGS) this.addLink({ rel: 'alternate', hreflang: l, href: url(l) });
    this.addLink({ rel: 'alternate', hreflang: 'x-default', href: url(DEFAULT_LANG) });
  }

  private addLink(attrs: Record<string, string>): void {
    const link = this.document.createElement('link');
    for (const [name, value] of Object.entries(attrs)) link.setAttribute(name, value);
    link.setAttribute('data-page-link', '');
    this.document.head.appendChild(link);
  }
}
