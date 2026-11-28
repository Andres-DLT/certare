import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UI } from '../content/copy';
import { PageService } from '../i18n/page.service';
import { href } from '../i18n/paths';

@Component({
  selector: 'cx-not-found',
  imports: [RouterLink],
  template: `
    @let l = lang();
    <section class="wrap page-head">
      <p class="eyebrow">404</p>
      <h1 class="display display--page">{{ ui.notFound.title[l] }}</h1>
      <p class="lead">{{ ui.notFound.text[l] }}</p>
      <a class="btn btn--primary" [routerLink]="home()">{{ ui.notFound.home[l] }}</a>
    </section>
  `,
})
export class NotFoundPage {
  protected readonly ui = UI;
  private readonly page = inject(PageService);
  protected readonly lang = this.page.lang;
  protected readonly home = computed(() => href(this.lang(), 'home'));

  constructor() {
    const l = this.lang();
    this.page.set({ key: 'notFound', title: UI.meta.notFound.title[l], description: UI.meta.notFound.description[l], noindex: true });
  }
}
