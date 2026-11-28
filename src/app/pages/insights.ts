import { Component, inject } from '@angular/core';
import { insightsInOrder } from '../content/catalog';
import { UI } from '../content/copy';
import { PageService } from '../i18n/page.service';
import { InsightCard } from './shared';

@Component({
  selector: 'cx-insights',
  imports: [InsightCard],
  template: `
    @let l = lang();
    <section class="wrap page-head">
      <h1 class="display display--page">{{ ui.insights.title[l] }}</h1>
      <p class="lead">{{ ui.insights.lead[l] }}</p>
    </section>
    <section class="wrap">
      <div class="grid grid--wide">
        @for (i of insights; track i.id) { <cx-insight-card [insight]="i" /> }
      </div>
    </section>
  `,
})
export class InsightsPage {
  protected readonly ui = UI;
  protected readonly insights = insightsInOrder();
  private readonly page = inject(PageService);
  protected readonly lang = this.page.lang;

  constructor() {
    const l = this.lang();
    this.page.set({ key: 'insights', title: UI.meta.insights.title[l], description: UI.meta.insights.description[l] });
  }
}
