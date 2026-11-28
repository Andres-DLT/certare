import { Component, inject } from '@angular/core';
import { SITE } from '../config';
import { UI } from '../content/copy';
import { PRIVACY } from '../content/privacy';
import { PageService } from '../i18n/page.service';

@Component({
  selector: 'cx-privacy',
  template: `
    @let l = lang();
    <article class="wrap page-head prose">
      <p class="eyebrow">Legal</p>
      <h1 class="display display--page">{{ ui.meta.privacy.title[l] }}</h1>
      <p class="meta">{{ updated[l] }}: {{ legal.lastUpdated }}</p>
      @if (!complete) {
        <p class="notice" data-placeholder="legal">{{ pending[l] }}</p>
      }
      @for (section of sections; track $index) {
        <h2 class="h3">{{ section.heading[l] }}</h2>
        @for (p of section.paragraphs; track $index) { <p>{{ fill(p[l]) }}</p> }
        @if (section.list; as list) {
          <ul>
            @for (item of list; track $index) { <li>{{ item[l] }}</li> }
          </ul>
        }
      }
    </article>
  `,
})
export class PrivacyPage {
  protected readonly ui = UI;
  protected readonly sections = PRIVACY;
  protected readonly legal = SITE.legal;
  protected readonly complete = !!(SITE.legal.entityName && SITE.legal.address && SITE.legal.email);
  protected readonly updated = { es: 'Última actualización', en: 'Last updated' } as const;
  protected readonly pending = {
    es: 'Este aviso está pendiente de completar con la razón social, el domicilio y el email de contacto.',
    en: 'This notice is pending the legal name, address and contact email.',
  } as const;
  private readonly page = inject(PageService);
  protected readonly lang = this.page.lang;

  constructor() {
    const l = this.lang();
    this.page.set({
      key: 'privacy',
      title: UI.meta.privacy.title[l],
      description: UI.meta.privacy.description[l],
      noindex: !this.complete,
    });
  }

  protected fill(text: string): string {
    const gap = (value: string, label: string) => value || `[${label}]`;
    const l = this.lang();
    return text
      .replace('{entity}', gap(this.legal.entityName, l === 'es' ? 'RAZÓN SOCIAL' : 'LEGAL NAME'))
      .replace('{address}', gap(this.legal.address, l === 'es' ? 'DOMICILIO' : 'ADDRESS'))
      .replaceAll('{email}', gap(this.legal.email, l === 'es' ? 'EMAIL DE CONTACTO' : 'CONTACT EMAIL'));
  }
}
