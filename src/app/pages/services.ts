import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { Router } from '@angular/router';
import { searchServices } from '../content/catalog';
import { UI } from '../content/copy';
import { PRACTICES, isPracticeId } from '../content/practices';
import { SERVICES } from '../content/services';
import { PracticeId } from '../content/types';
import { PageService } from '../i18n/page.service';
import { ServiceCard } from './shared';

type Filter = PracticeId | 'all';

@Component({
  selector: 'cx-services',
  imports: [ServiceCard],
  template: `
    @let l = lang();
    <section class="wrap page-head">
      <h1 class="display display--page">{{ ui.services.title[l] }}</h1>
      <p class="lead">{{ ui.services.lead[l] }}</p>
    </section>

    <section class="wrap">
      <div class="filters">
        <label class="field field--search">
          <span class="field__label">{{ ui.services.searchLabel[l] }}</span>
          <input class="input" type="search" [value]="query()" [placeholder]="ui.services.searchPlaceholder[l]"
                 (input)="setQuery($any($event.target).value)" />
        </label>
        <div class="chips" role="group" [attr.aria-label]="ui.services.filterLabel[l]">
          <button type="button" class="chip" [attr.aria-pressed]="filter() === 'all'" (click)="setFilter('all')">
            {{ ui.services.all[l] }} <span class="chip__count">{{ total }}</span>
          </button>
          @for (p of practices; track p.id) {
            <button type="button" class="chip" [attr.aria-pressed]="filter() === p.id" (click)="setFilter(p.id)">
              <span class="dot" aria-hidden="true" [style.background]="p.dot"></span>{{ p.name[l] }}
              <span class="chip__count">{{ counts()[p.id] }}</span>
            </button>
          }
        </div>
      </div>

      <p class="meta results" aria-live="polite">{{ results().length }} {{ ui.services.results[l] }}</p>

      @if (selected(); as p) {
        <div class="practice-intro">
          <h2 class="h2">{{ p.title[l] }}</h2>
          <p class="section__text">{{ p.summary[l] }}</p>
        </div>
      }

      @if (results().length) {
        <div class="grid grid--wide">
          @for (s of results(); track s.practice + s.id) {
            <cx-service-card [service]="s" [showPractice]="filter() === 'all'" />
          }
        </div>
      } @else {
        <div class="empty">
          <p>{{ ui.services.empty[l] }}</p>
          <button type="button" class="btn btn--ghost" (click)="clear()">{{ ui.services.clear[l] }}</button>
        </div>
      }
    </section>
  `,
})
export class ServicesPage {
  /** Query parameters: `p` practice, `q` search text. */
  readonly p = input<string>();
  readonly q = input<string>();

  protected readonly ui = UI;
  protected readonly practices = PRACTICES;
  protected readonly total = SERVICES.length;
  private readonly page = inject(PageService);
  private readonly router = inject(Router);
  protected readonly lang = this.page.lang;

  protected readonly filter = linkedSignal<Filter>(() => {
    const p = this.p();
    return isPracticeId(p) ? p : 'all';
  });
  protected readonly query = linkedSignal(() => this.q() ?? '');
  protected readonly selected = computed(() => PRACTICES.find((p) => p.id === this.filter()));

  /** Results for the current query, before the practice filter. */
  private readonly matching = computed(() => searchServices(this.ordered, this.query(), this.lang()));
  protected readonly results = computed(() => {
    const f = this.filter();
    return f === 'all' ? this.matching() : this.matching().filter((s) => s.practice === f);
  });
  protected readonly counts = computed(() => {
    const counts = Object.fromEntries(PRACTICES.map((p) => [p.id, 0])) as Record<PracticeId, number>;
    for (const s of this.matching()) counts[s.practice]++;
    return counts;
  });

  /** Practices in site order, services in catalog order within each. */
  private readonly ordered = PRACTICES.flatMap((p) =>
    SERVICES.filter((s) => s.practice === p.id).sort((a, b) => a.order - b.order),
  );

  constructor() {
    const l = this.lang();
    this.page.set({ key: 'services', title: UI.meta.services.title[l], description: UI.meta.services.description[l] });
  }

  protected setFilter(filter: Filter): void {
    this.filter.set(filter);
    this.syncUrl();
  }

  protected setQuery(query: string): void {
    this.query.set(query);
    this.syncUrl();
  }

  protected clear(): void {
    this.filter.set('all');
    this.query.set('');
    this.syncUrl();
  }

  private syncUrl(): void {
    const f = this.filter();
    const q = this.query().trim();
    void this.router.navigate([], {
      queryParams: { p: f === 'all' ? null : f, q: q || null },
      replaceUrl: true,
    });
  }
}
