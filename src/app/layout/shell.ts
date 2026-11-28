import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { SITE } from '../config';
import { UI } from '../content/copy';
import { Lang } from '../content/types';
import { PageService } from '../i18n/page.service';
import { href, otherLang } from '../i18n/paths';

/** Header, footer and page outlet for one language (`/es` or `/en`). */
@Component({
  selector: 'cx-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <a class="skip-link" href="#main">{{ ui.skip[lang()] }}</a>
    <header class="site-header">
      <div class="wrap site-header__bar">
        <a class="brand" [routerLink]="links().home">
          <span class="brand__mark" aria-hidden="true">C<span class="brand__dot"></span></span>
          <span class="brand__word">Certare</span>
        </a>
        <nav id="site-nav" class="site-nav" [class.is-open]="menuOpen()" [attr.aria-label]="ui.nav.label[lang()]">
          <a [routerLink]="links().services" [queryParams]="{ p: 'ai' }">{{ ui.nav.ai[lang()] }}</a>
          <a [routerLink]="links().services" routerLinkActive="is-active">{{ ui.nav.services[lang()] }}</a>
          <a [routerLink]="links().process" routerLinkActive="is-active">{{ ui.nav.process[lang()] }}</a>
          <a [routerLink]="links().insights" routerLinkActive="is-active">{{ ui.nav.insights[lang()] }}</a>
          <a [routerLink]="links().about" routerLinkActive="is-active">{{ ui.nav.about[lang()] }}</a>
          <a class="site-nav__lang" [routerLink]="page.alternateHref()" [attr.hreflang]="other()">
            <span [attr.lang]="other()">{{ ui.nav.switchTo[lang()] }}</span><span class="visually-hidden"> — {{ ui.nav.switchToLabel[lang()] }}</span>
          </a>
        </nav>
        <div class="site-header__actions">
          <a class="btn btn--primary btn--sm" [routerLink]="links().contact">{{ ui.nav.cta[lang()] }}</a>
          <button class="menu-btn" type="button" aria-controls="site-nav" [attr.aria-expanded]="menuOpen()"
                  (click)="menuOpen.set(!menuOpen())">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round">
              @if (menuOpen()) { <path d="M6 6l12 12M18 6 6 18" /> } @else { <path d="M4 7h16M4 12h16M4 17h16" /> }
            </svg>
            {{ ui.nav.menu[lang()] }}
          </button>
        </div>
      </div>
    </header>

    <main id="main" tabindex="-1">
      <router-outlet />
    </main>

    <footer class="site-footer">
      <div class="wrap site-footer__inner">
        <p class="site-footer__brand"><span class="brand__word">Certare</span> · {{ ui.brandTagline[lang()] }}</p>
        <nav class="site-footer__nav" [attr.aria-label]="ui.footer.label[lang()]">
          <a [routerLink]="links().services">{{ ui.nav.services[lang()] }}</a>
          <a [routerLink]="links().insights">{{ ui.nav.insights[lang()] }}</a>
          <a [routerLink]="links().contact">{{ ui.footer.contact[lang()] }}</a>
          <a [routerLink]="links().privacy">{{ ui.footer.privacy[lang()] }}</a>
        </nav>
        <p class="site-footer__meta">{{ ui.location[lang()] }}</p>
        <p class="site-footer__meta">© {{ year }} Certare@if (legalName) { · {{ legalName }} }</p>
      </div>
    </footer>
  `,
})
export class Shell {
  protected readonly ui = UI;
  protected readonly page = inject(PageService);
  protected readonly lang = this.page.lang;
  protected readonly other = computed(() => otherLang(this.lang()));
  protected readonly menuOpen = signal(false);
  protected readonly year = new Date().getFullYear();
  protected readonly legalName = SITE.legal.entityName;
  protected readonly links = computed(() => {
    const l = this.lang();
    return {
      home: href(l, 'home'),
      services: href(l, 'services'),
      process: href(l, 'process'),
      insights: href(l, 'insights'),
      about: href(l, 'about'),
      contact: href(l, 'contact'),
      privacy: href(l, 'privacy'),
    };
  });

  constructor() {
    const lang = inject(ActivatedRoute).snapshot.data['lang'] as Lang;
    this.page.setLang(lang);
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => this.menuOpen.set(false));
  }
}
