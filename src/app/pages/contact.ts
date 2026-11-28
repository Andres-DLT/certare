import { Component, ElementRef, Injector, afterNextRender, computed, inject, input, linkedSignal, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../config';
import { DiscoveryErrors, DiscoveryForm, LIMITS, buildRequest, emptyForm, submitRequest, summaryLines, validateStep } from '../contact/discovery';
import { serviceByRef } from '../content/catalog';
import { UI } from '../content/copy';
import { PRACTICES } from '../content/practices';
import { PageService } from '../i18n/page.service';
import { href } from '../i18n/paths';

type Status = 'idle' | 'sending' | 'sent' | 'error';

@Component({
  selector: 'cx-contact',
  imports: [RouterLink],
  template: `
    @let l = lang();
    @let c = ui.contact;
    @let f = form();
    @let e = errors();
    <section class="wrap page-head contact">
      <div class="contact__intro">
        <p class="eyebrow">{{ ui.footer.contact[l] }}</p>
        <h1 class="display display--page">{{ c.title[l] }}</h1>
        <p class="lead">{{ c.lead[l] }}</p>
        @if (email) {
          <p class="section__text">{{ c.writeInstead[l] }} <a [href]="'mailto:' + email">{{ email }}</a></p>
        }
        <p class="meta">{{ ui.process.scopeNote[l] }}</p>
      </div>

      <div class="panel contact__form">
        @if (status() === 'sent') {
          <div role="status">
            <h2 class="h3" #stepHeading tabindex="-1">{{ c.sentTitle[l] }}</h2>
            <p class="card__text">{{ c.sentText[l] }}</p>
          </div>
        } @else {
          <ol class="stepper">
            @for (s of c.steps; track $index) {
              <li class="stepper__item" [class.is-current]="step() === $index" [attr.aria-current]="step() === $index ? 'step' : null">
                {{ $index + 1 }} · {{ s[l] }}
              </li>
            }
          </ol>
          <h2 class="visually-hidden" #stepHeading tabindex="-1">{{ c.stepOf[l] }} {{ step() + 1 }}: {{ c.steps[step()][l] }}</h2>

          <form novalidate (submit)="$event.preventDefault(); next()">
            <div class="visually-hidden" aria-hidden="true">
              <label>Website <input type="text" name="website" tabindex="-1" autocomplete="off" (input)="trap = $any($event.target).value" /></label>
            </div>

            @switch (step()) {
              @case (0) {
                <div class="field">
                  <label class="field__label" for="f-name">{{ c.name[l] }}</label>
                  <input class="input" id="f-name" name="name" autocomplete="name" [value]="f.name" [attr.maxlength]="limits.nameMax"
                         [attr.aria-invalid]="!!e.name" [attr.aria-describedby]="e.name ? 'f-name-err' : null" (input)="set('name', $event)" />
                  @if (e.name) { <p class="field__error" id="f-name-err">{{ e.name }}</p> }
                </div>
                <div class="field">
                  <label class="field__label" for="f-email">{{ c.email[l] }}</label>
                  <input class="input" id="f-email" name="email" type="email" autocomplete="email" [value]="f.email"
                         [attr.aria-invalid]="!!e.email" [attr.aria-describedby]="e.email ? 'f-email-err' : null" (input)="set('email', $event)" />
                  @if (e.email) { <p class="field__error" id="f-email-err">{{ e.email }}</p> }
                </div>
                <div class="field">
                  <label class="field__label" for="f-company">{{ c.company[l] }}</label>
                  <input class="input" id="f-company" name="company" autocomplete="organization" maxlength="120" [value]="f.company" (input)="set('company', $event)" />
                </div>
              }
              @case (1) {
                @if (selectedService(); as s) {
                  <p class="meta">{{ c.selectedService[l] }}: {{ s }}</p>
                }
                <div class="field">
                  <label class="field__label" for="f-interest">{{ c.interest[l] }}</label>
                  <select class="input" id="f-interest" name="interest" (change)="set('interest', $event)">
                    <option value="" [selected]="!f.interest">{{ c.interestUnsure[l] }}</option>
                    @for (p of practices; track p.id) {
                      <option [value]="p.id" [selected]="f.interest === p.id">{{ p.name[l] }}</option>
                    }
                  </select>
                </div>
                <div class="field">
                  <label class="field__label" for="f-timeline">{{ c.timeline[l] }}</label>
                  <select class="input" id="f-timeline" name="timeline" (change)="set('timeline', $event)">
                    <option value="" [selected]="!f.timeline">—</option>
                    @for (t of c.timelines; track t.id) {
                      <option [value]="t.id" [selected]="f.timeline === t.id">{{ t.label[l] }}</option>
                    }
                  </select>
                </div>
                <div class="field">
                  <label class="field__label" for="f-desc">{{ c.description[l] }}</label>
                  <textarea class="input textarea" id="f-desc" name="description" rows="6" [attr.maxlength]="limits.descriptionMax"
                            [attr.aria-invalid]="!!e.description" aria-describedby="f-desc-hint f-desc-err"
                            [value]="f.description" (input)="set('description', $event)"></textarea>
                  <p class="field__hint" id="f-desc-hint">{{ c.descriptionHint[l] }} ({{ f.description.trim().length }}/{{ limits.descriptionMax }})</p>
                  @if (e.description) { <p class="field__error" id="f-desc-err">{{ e.description }}</p> }
                </div>
              }
              @case (2) {
                <dl class="summary">
                  @for (line of summary(); track line.label) {
                    <div class="summary__row"><dt>{{ line.label }}</dt><dd>{{ line.value }}</dd></div>
                  }
                  <div class="summary__row summary__row--block"><dt>{{ c.description[l] }}</dt><dd>{{ f.description.trim() }}</dd></div>
                </dl>
                <div class="field field--check">
                  <input type="checkbox" id="f-consent" name="consent" [checked]="f.consent" [attr.aria-invalid]="!!e.consent"
                         [attr.aria-describedby]="e.consent ? 'f-consent-err' : null" (change)="setConsent($event)" />
                  <label for="f-consent">{{ c.consent[l] }} <a [routerLink]="privacy()" target="_blank">{{ ui.footer.privacy[l] }}</a></label>
                </div>
                @if (e.consent) { <p class="field__error" id="f-consent-err">{{ e.consent }}</p> }
                @if (status() === 'error') { <p class="field__error" role="alert">{{ c.errorText[l] }}</p> }
              }
            }

            <div class="actions">
              @if (step() > 0) {
                <button type="button" class="btn btn--ghost" (click)="back()" [disabled]="status() === 'sending'">{{ c.back[l] }}</button>
              }
              <button type="submit" class="btn btn--primary" [disabled]="status() === 'sending'">
                {{ step() < 2 ? c.next[l] : status() === 'sending' ? c.sending[l] : c.submit[l] }}
              </button>
            </div>
          </form>
        }
      </div>
    </section>
  `,
})
export class ContactPage {
  /** Query parameter `s`: the service the visitor came from, as `practice/id`. */
  readonly s = input<string>();

  protected readonly ui = UI;
  protected readonly practices = PRACTICES;
  protected readonly limits = LIMITS;
  protected readonly email = SITE.contactEmail;
  private readonly page = inject(PageService);
  private readonly injector = inject(Injector);
  private readonly heading = viewChild<ElementRef<HTMLElement>>('stepHeading');
  protected readonly lang = this.page.lang;

  protected readonly step = signal(0);
  protected readonly status = signal<Status>('idle');
  protected readonly form = linkedSignal<DiscoveryForm>(() => emptyForm(this.s() ?? ''));
  protected readonly errors = signal<DiscoveryErrors>({});
  protected readonly summary = computed(() => summaryLines(this.form(), this.lang()));
  protected readonly selectedService = computed(() => serviceByRef(this.form().serviceRef)?.title[this.lang()]);
  protected readonly privacy = computed(() => href(this.lang(), 'privacy'));
  /** Honeypot: filled only by bots. */
  protected trap = '';

  constructor() {
    const l = this.lang();
    this.page.set({ key: 'contact', title: UI.meta.contact.title[l], description: UI.meta.contact.description[l] });
  }

  protected set(field: 'name' | 'email' | 'company' | 'interest' | 'timeline' | 'description', event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.form.update((f) => ({ ...f, [field]: value }));
    if (field in this.errors()) this.errors.update((e) => ({ ...e, [field]: undefined }));
  }

  protected setConsent(event: Event): void {
    const consent = (event.target as HTMLInputElement).checked;
    this.form.update((f) => ({ ...f, consent }));
    this.errors.update((e) => ({ ...e, consent: undefined }));
  }

  protected back(): void {
    this.errors.set({});
    this.status.set('idle');
    this.goTo(this.step() - 1);
  }

  protected async next(): Promise<void> {
    const errors = validateStep(this.step(), this.form(), this.lang());
    this.errors.set(errors);
    if (Object.values(errors).some(Boolean)) {
      afterNextRender(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), { injector: this.injector });
      return;
    }
    if (this.step() < 2) {
      this.goTo(this.step() + 1);
      return;
    }
    this.status.set('sending');
    try {
      if (!this.trap) await submitRequest(buildRequest(this.form(), this.lang()));
      this.status.set('sent');
      this.focusHeading();
    } catch {
      this.status.set('error');
    }
  }

  private goTo(step: number): void {
    this.step.set(step);
    this.focusHeading();
  }

  private focusHeading(): void {
    afterNextRender(() => this.heading()?.nativeElement.focus(), { injector: this.injector });
  }
}
