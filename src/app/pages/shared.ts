import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UI } from '../content/copy';
import { practiceById } from '../content/practices';
import { Insight, Service } from '../content/types';
import { PageService } from '../i18n/page.service';
import { href } from '../i18n/paths';

/** Card for one service, linking to its detail page. */
@Component({
  selector: 'cx-service-card',
  imports: [RouterLink],
  template: `
    @let s = service();
    @let l = lang();
    <article class="card card--surface">
      <p class="pill">{{ s.phase[l] }}</p>
      <h3 class="card__title">
        <a class="card__link" [routerLink]="link()">{{ s.title[l] }}</a>
      </h3>
      <p class="card__text">{{ s.description[l] }}</p>
      @if (showPractice()) {
        <p class="meta"><span class="dot" aria-hidden="true" [style.background]="practice()?.dot"></span>{{ practice()?.name?.[l] }}</p>
      }
      <p class="meta card__foot">{{ items() }}</p>
    </article>
  `,
})
export class ServiceCard {
  readonly service = input.required<Service>();
  readonly showPractice = input(false);
  protected readonly lang = inject(PageService).lang;
  protected readonly practice = computed(() => practiceById(this.service().practice));
  protected readonly link = computed(() =>
    href(this.lang(), 'service', { practice: this.service().practice, id: this.service().id }),
  );
  /** Deliverables, or the scope tags for services that list no deliverables. */
  protected readonly items = computed(() => {
    const s = this.service();
    const list = s.deliverables.length ? s.deliverables : s.tags;
    return list.map((d) => d[this.lang()]).join(' · ');
  });
}

/** Card for one insight. */
@Component({
  selector: 'cx-insight-card',
  imports: [RouterLink],
  template: `
    @let i = insight();
    @let l = lang();
    <article class="card card--surface">
      <p class="meta">{{ i.tags[0][l] }} · {{ i.readingMinutes }} {{ ui.common.minutes[l] }}</p>
      <h3 class="card__title">
        <a class="card__link" [routerLink]="link()">{{ i.title[l] }}</a>
      </h3>
      <p class="card__text">{{ i.excerpt[l] }}</p>
      <p class="card__foot"><span class="link-arrow" aria-hidden="true">{{ ui.common.read[l] }} →</span></p>
    </article>
  `,
})
export class InsightCard {
  readonly insight = input.required<Insight>();
  protected readonly ui = UI;
  protected readonly lang = inject(PageService).lang;
  protected readonly link = computed(() => href(this.lang(), 'insight', { id: this.insight().id }));
}
