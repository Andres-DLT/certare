import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findInsight, serviceByRef } from '../content/catalog';
import { UI } from '../content/copy';
import { Service } from '../content/types';
import { PageService } from '../i18n/page.service';
import { href } from '../i18n/paths';
import { ServiceCard } from './shared';

@Component({
  selector: 'cx-insight-detail',
  imports: [RouterLink, ServiceCard],
  template: `
    @let l = lang();
    @if (insight(); as i) {
      <article class="wrap page-head prose">
        <nav class="crumbs meta" [attr.aria-label]="ui.insights.title[l]">
          <a [routerLink]="back()">{{ ui.insights.back[l] }}</a>
        </nav>
        <p class="meta">{{ tags() }} · {{ i.readingMinutes }} {{ ui.common.minutes[l] }}</p>
        <h1 class="display display--page">{{ i.title[l] }}</h1>
        <p class="lead">{{ i.excerpt[l] }}</p>
        @for (p of paragraphs(); track $index) { <p>{{ p }}</p> }
        @if (sources()) { <p class="meta sources">{{ sources() }}</p> }
      </article>

      @if (related().length) {
        <section class="wrap section" aria-labelledby="h-related">
          <h2 class="h2" id="h-related">{{ ui.common.related[l] }}</h2>
          <div class="grid grid--wide">
            @for (s of related(); track s.id) { <cx-service-card [service]="s" [showPractice]="true" /> }
          </div>
        </section>
      }
    } @else {
      <section class="wrap page-head">
        <h1 class="display display--page">{{ ui.notFound.title[l] }}</h1>
        <p class="lead">{{ ui.insights.notFound[l] }}</p>
        <a class="btn btn--ghost" [routerLink]="back()">{{ ui.insights.back[l] }}</a>
      </section>
    }
  `,
})
export class InsightDetailPage {
  readonly id = input<string>();

  protected readonly ui = UI;
  private readonly page = inject(PageService);
  protected readonly lang = this.page.lang;
  protected readonly insight = computed(() => findInsight(this.id()));
  protected readonly back = computed(() => href(this.lang(), 'insights'));
  protected readonly tags = computed(() => this.insight()?.tags.map((t) => t[this.lang()]).join(' · ') ?? '');
  /** Body paragraphs without the trailing "Sources:" line, which is shown apart. */
  private readonly body = computed(() => this.insight()?.body.map((p) => p[this.lang()]) ?? []);
  protected readonly sources = computed(() => this.body().find((p) => /^(Fuentes|Sources):/.test(p)) ?? '');
  protected readonly paragraphs = computed(() => this.body().filter((p) => p !== this.sources()));
  protected readonly related = computed(
    () => (this.insight()?.related.map(serviceByRef).filter((s): s is Service => !!s) ?? []),
  );

  ngOnInit(): void {
    const i = this.insight();
    const l = this.lang();
    if (i) {
      this.page.set({ key: 'insight', params: { id: i.id }, title: i.title[l], description: i.excerpt[l] });
    } else {
      this.page.set({ key: 'insights', title: UI.meta.notFound.title[l], description: UI.meta.notFound.description[l], noindex: true });
    }
  }
}
