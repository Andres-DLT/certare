import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { servicesOf } from '../content/catalog';
import { UI } from '../content/copy';
import { PRACTICES } from '../content/practices';
import { PracticeId } from '../content/types';
import { PageService } from '../i18n/page.service';
import { href } from '../i18n/paths';

@Component({
  selector: 'cx-about',
  imports: [RouterLink],
  template: `
    @let l = lang();
    <section class="wrap page-head">
      <p class="eyebrow">{{ ui.nav.about[l] }}</p>
      <h1 class="display display--page">{{ ui.about.title[l] }}</h1>
      <p class="lead">{{ ui.about.lead[l] }}</p>
      <p class="meta">{{ ui.location[l] }}</p>
    </section>

    <section class="wrap section" aria-labelledby="h-principles">
      <div class="grid principles">
        @for (p of ui.about.principles; track $index) {
          <div class="principle"><h2 class="h3">{{ p.title[l] }}</h2><p class="card__text">{{ p.text[l] }}</p></div>
        }
      </div>
    </section>

    <section class="wrap section" aria-labelledby="h-practices">
      <h2 class="h2" id="h-practices">{{ ui.about.practicesTitle[l] }}</h2>
      <ul class="rows">
        @for (p of practices; track p.id) {
          <li class="rows__item">
            <p class="meta rows__label"><span class="dot" aria-hidden="true" [style.background]="p.dot"></span>{{ p.name[l] }}</p>
            <div class="rows__body">
              <h3 class="h3"><a [routerLink]="services()" [queryParams]="{ p: p.id }">{{ p.title[l] }}</a></h3>
              <p class="card__text">{{ p.summary[l] }}</p>
            </div>
            <p class="meta">{{ count(p.id) }} {{ ui.common.services[l] }}</p>
          </li>
        }
      </ul>
    </section>
  `,
})
export class AboutPage {
  protected readonly ui = UI;
  protected readonly practices = PRACTICES;
  private readonly page = inject(PageService);
  protected readonly lang = this.page.lang;
  protected readonly services = computed(() => href(this.lang(), 'services'));

  constructor() {
    const l = this.lang();
    this.page.set({ key: 'about', title: UI.meta.about.title[l], description: UI.meta.about.description[l] });
  }

  protected count(id: PracticeId): number {
    return servicesOf(id).length;
  }
}
