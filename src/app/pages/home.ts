import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { insightsInOrder, servicesOf } from '../content/catalog';
import { UI } from '../content/copy';
import { PRACTICES } from '../content/practices';
import { PageService } from '../i18n/page.service';
import { href } from '../i18n/paths';
import { InsightCard, ServiceCard } from './shared';

/** AI services shown on the home page, in this order. */
const FEATURED_AI = [
  'ai-opportunity-assessment',
  'llm-integration',
  'rag-systems',
  'ai-agents',
  'llm-evaluation',
  'ai-red-teaming',
  'ai-governance',
];

@Component({
  selector: 'cx-home',
  imports: [RouterLink, ServiceCard, InsightCard],
  template: `
    @let l = lang();
    <section class="wrap hero">
      <div class="hero__main">
        <p class="eyebrow"><span class="dot dot--accent" aria-hidden="true"></span>{{ ui.home.eyebrow[l] }}</p>
        <h1 class="display">{{ ui.home.title[l] }}</h1>
        <p class="lead">{{ ui.home.lead[l] }}</p>
        <div class="actions">
          <a class="btn btn--primary" [routerLink]="links().contact">{{ ui.common.bookDiscovery[l] }}</a>
          <a class="btn btn--ghost" [routerLink]="links().services">{{ ui.common.allServices[l] }}</a>
        </div>
      </div>
      <aside class="panel" [attr.aria-label]="ui.home.handoffTitle[l]">
        <p class="meta">{{ ui.home.handoffTitle[l] }}</p>
        <ul class="checklist">
          @for (item of ui.home.handoff; track $index) {
            <li>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              {{ item[l] }}
            </li>
          }
        </ul>
        <p class="meta panel__note">{{ ui.home.handoffNote[l] }}</p>
      </aside>
    </section>

    <section class="wrap" [attr.aria-label]="ui.home.eyebrow[l]">
      <dl class="facts">
        @for (f of ui.home.facts; track f.value) {
          <div class="facts__item"><dt class="facts__value">{{ f.value }}</dt><dd>{{ f.label[l] }}</dd></div>
        }
      </dl>
    </section>

    <section class="wrap section" id="ia" aria-labelledby="h-ai">
      <p class="eyebrow"><span class="dot" aria-hidden="true" [style.background]="ai.dot"></span>{{ ui.home.aiEyebrow[l] }}</p>
      <div class="section__head">
        <h2 class="h2" id="h-ai">{{ ai.title[l] }}</h2>
        <p class="section__text">{{ ui.home.aiText[l] }}</p>
      </div>
      <div class="grid grid--wide">
        @for (s of featuredAi; track s.id) { <cx-service-card [service]="s" /> }
      </div>
      <a class="link-arrow" [routerLink]="links().services" [queryParams]="{ p: 'ai' }">{{ ui.home.aiAll[l] }} →</a>
    </section>

    <section class="wrap section" aria-labelledby="h-eng">
      <p class="eyebrow">{{ ui.home.engEyebrow[l] }}</p>
      <div class="section__head">
        <h2 class="h2" id="h-eng">{{ ui.home.engTitle[l] }}</h2>
        <p class="section__text">{{ ui.home.engText[l] }}</p>
      </div>
      <div class="grid">
        @for (p of engineering; track p.id) {
          <article class="card">
            <p class="meta"><span class="dot" aria-hidden="true" [style.background]="p.dot"></span>{{ p.name[l] }} · {{ count(p.id) }} {{ ui.common.services[l] }}</p>
            <h3 class="card__title">
              <a class="card__link" [routerLink]="links().services" [queryParams]="{ p: p.id }">{{ p.title[l] }}</a>
            </h3>
            <p class="card__text">{{ p.summary[l] }}</p>
            <p class="card__foot"><span class="link-arrow" aria-hidden="true">{{ ui.common.seeServices[l] }} →</span></p>
          </article>
        }
      </div>
    </section>

    <section class="wrap section" aria-labelledby="h-process">
      <p class="eyebrow">{{ ui.home.processEyebrow[l] }}</p>
      <h2 class="h2" id="h-process">{{ ui.process.title[l] }}</h2>
      <ol class="steps">
        @for (s of ui.process.steps; track $index) {
          <li class="steps__item">
            <p class="meta steps__num"><span class="steps__node" aria-hidden="true"></span>0{{ $index + 1 }}</p>
            <h3 class="h3">{{ s.title[l] }}</h3>
            <p class="card__text">{{ s.text[l] }}</p>
            <p class="meta">→ {{ s.out[l] }}</p>
          </li>
        }
      </ol>
      <a class="link-arrow" [routerLink]="links().process">{{ ui.nav.process[l] }} →</a>
    </section>

    <section class="wrap section" aria-labelledby="h-cases">
      <p class="eyebrow">{{ ui.home.casesEyebrow[l] }}</p>
      <div class="section__head">
        <h2 class="h2" id="h-cases">{{ ui.home.casesTitle[l] }}</h2>
        <p class="section__text">{{ ui.home.casesText[l] }}</p>
      </div>
    </section>

    <section class="wrap section" aria-labelledby="h-insights">
      <p class="eyebrow">{{ ui.home.insightsEyebrow[l] }}</p>
      <h2 class="h2" id="h-insights">{{ ui.home.insightsTitle[l] }}</h2>
      <div class="grid grid--wide">
        @for (i of insights; track i.id) { <cx-insight-card [insight]="i" /> }
      </div>
    </section>

    <section class="wrap section" aria-labelledby="h-about">
      <p class="eyebrow">{{ ui.home.aboutEyebrow[l] }}</p>
      <h2 class="h2" id="h-about">{{ ui.about.title[l] }}</h2>
      <div class="grid principles">
        @for (p of ui.about.principles; track $index) {
          <div class="principle"><h3 class="h3">{{ p.title[l] }}</h3><p class="card__text">{{ p.text[l] }}</p></div>
        }
      </div>
    </section>

    <section class="wrap section">
      <div class="band">
        <div>
          <p class="eyebrow">{{ ui.home.contactEyebrow[l] }}</p>
          <h2 class="h2">{{ ui.contact.title[l] }}</h2>
          <p class="section__text">{{ ui.contact.lead[l] }}</p>
        </div>
        <a class="btn btn--primary" [routerLink]="links().contact">{{ ui.common.bookDiscovery[l] }}</a>
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly ui = UI;
  private readonly page = inject(PageService);
  protected readonly lang = this.page.lang;
  protected readonly ai = PRACTICES[0];
  protected readonly engineering = PRACTICES.slice(1);
  protected readonly featuredAi = FEATURED_AI.map((id) => servicesOf('ai').find((s) => s.id === id)!).filter(Boolean);
  protected readonly insights = insightsInOrder();
  protected readonly links = computed(() => ({
    contact: href(this.lang(), 'contact'),
    services: href(this.lang(), 'services'),
    process: href(this.lang(), 'process'),
  }));

  constructor() {
    const l = this.lang();
    this.page.set({ key: 'home', title: UI.meta.home.title[l], description: UI.meta.home.description[l] });
  }

  protected count(practice: Parameters<typeof servicesOf>[0]): number {
    return servicesOf(practice).length;
  }
}
