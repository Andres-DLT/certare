import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findService, refOf, servicesOf } from '../content/catalog';
import { UI } from '../content/copy';
import { practiceById } from '../content/practices';
import { PageService } from '../i18n/page.service';
import { href } from '../i18n/paths';
import { ServiceCard } from './shared';

@Component({
  selector: 'cx-service-detail',
  imports: [RouterLink, ServiceCard],
  template: `
    @let l = lang();
    @if (service(); as s) {
      <article class="wrap page-head detail">
        <nav class="crumbs meta" [attr.aria-label]="ui.services.title[l]">
          <a [routerLink]="links().services">{{ ui.services.title[l] }}</a>
          <span aria-hidden="true">/</span>
          <a [routerLink]="links().services" [queryParams]="{ p: s.practice }">{{ practice()?.name?.[l] }}</a>
        </nav>
        <p class="pill">{{ s.phase[l] }}</p>
        <h1 class="display display--page">{{ s.title[l] }}</h1>
        <p class="lead">{{ s.description[l] }}</p>

        <div class="detail__grid">
          <section class="panel" aria-labelledby="h-items">
            <h2 class="meta" id="h-items">{{ s.deliverables.length ? ui.common.deliverables[l] : ui.common.includes[l] }}</h2>
            <ul class="checklist">
              @for (d of (s.deliverables.length ? s.deliverables : s.tags); track $index) {
                <li>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                       stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  {{ d[l] }}
                </li>
              }
            </ul>
          </section>
          <section class="detail__cta">
            <p class="section__text">{{ practice()?.summary?.[l] }}</p>
            <a class="btn btn--primary" [routerLink]="links().contact" [queryParams]="{ s: ref() }">{{ ui.service.ask[l] }}</a>
            <p class="meta">{{ ui.process.scopeNote[l] }}</p>
          </section>
        </div>
      </article>

      <section class="wrap section" aria-labelledby="h-more">
        <h2 class="h2" id="h-more">{{ ui.service.more[l] }} {{ practice()?.name?.[l] }}</h2>
        <div class="grid grid--wide">
          @for (r of related(); track r.id) { <cx-service-card [service]="r" /> }
        </div>
      </section>
    } @else {
      <section class="wrap page-head">
        <h1 class="display display--page">{{ ui.notFound.title[l] }}</h1>
        <p class="lead">{{ ui.service.notFound[l] }}</p>
        <a class="btn btn--ghost" [routerLink]="links().services">{{ ui.services.title[l] }}</a>
      </section>
    }
  `,
})
export class ServiceDetailPage {
  readonly practiceId = input<string>(undefined, { alias: 'practice' });
  readonly id = input<string>();

  protected readonly ui = UI;
  private readonly page = inject(PageService);
  protected readonly lang = this.page.lang;
  protected readonly service = computed(() => findService(this.practiceId(), this.id()));
  protected readonly practice = computed(() => practiceById(this.practiceId() ?? ''));
  protected readonly ref = computed(() => {
    const s = this.service();
    return s ? refOf(s) : null;
  });
  protected readonly related = computed(() => {
    const s = this.service();
    if (!s) return [];
    const list = servicesOf(s.practice).filter((x) => x.id !== s.id);
    const i = list.findIndex((x) => x.order > s.order);
    return [...list.slice(Math.max(i, 0)), ...list.slice(0, Math.max(i, 0))].slice(0, 3);
  });
  protected readonly links = computed(() => ({
    services: href(this.lang(), 'services'),
    contact: href(this.lang(), 'contact'),
  }));

  ngOnInit(): void {
    const s = this.service();
    const l = this.lang();
    if (s) {
      this.page.set({
        key: 'service',
        params: { practice: s.practice, id: s.id },
        title: s.title[l],
        description: s.description[l],
      });
    } else {
      this.page.set({ key: 'services', title: UI.meta.notFound.title[l], description: UI.meta.notFound.description[l], noindex: true });
    }
  }
}
