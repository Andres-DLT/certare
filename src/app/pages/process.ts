import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UI } from '../content/copy';
import { PageService } from '../i18n/page.service';
import { href } from '../i18n/paths';

@Component({
  selector: 'cx-process',
  imports: [RouterLink],
  template: `
    @let l = lang();
    <section class="wrap page-head">
      <p class="eyebrow">{{ ui.nav.process[l] }}</p>
      <h1 class="display display--page">{{ ui.process.title[l] }}</h1>
      <p class="lead">{{ ui.process.lead[l] }}</p>
    </section>

    <section class="wrap">
      <ol class="timeline">
        @for (s of ui.process.steps; track $index) {
          <li class="timeline__item">
            <p class="timeline__num" aria-hidden="true">0{{ $index + 1 }}</p>
            <div>
              <h2 class="h3">{{ s.title[l] }}</h2>
              <p class="card__text">{{ s.text[l] }}</p>
              <p class="meta">{{ ui.process.deliverable[l] }}: {{ s.out[l] }}</p>
            </div>
          </li>
        }
      </ol>
      <p class="meta">{{ ui.process.scopeNote[l] }}</p>
    </section>

    <section class="wrap section">
      <div class="band">
        <div>
          <h2 class="h2">{{ ui.contact.title[l] }}</h2>
          <p class="section__text">{{ ui.contact.lead[l] }}</p>
        </div>
        <a class="btn btn--primary" [routerLink]="contact()">{{ ui.common.bookDiscovery[l] }}</a>
      </div>
    </section>
  `,
})
export class ProcessPage {
  protected readonly ui = UI;
  private readonly page = inject(PageService);
  protected readonly lang = this.page.lang;
  protected readonly contact = computed(() => href(this.lang(), 'contact'));

  constructor() {
    const l = this.lang();
    this.page.set({ key: 'process', title: UI.meta.process.title[l], description: UI.meta.process.description[l] });
  }
}
