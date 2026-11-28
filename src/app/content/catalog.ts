import { INSIGHTS } from './insights';
import { SERVICES } from './services';
import { Insight, Lang, PracticeId, Service } from './types';

export function servicesOf(practice: PracticeId): readonly Service[] {
  return SERVICES.filter((s) => s.practice === practice).sort((a, b) => a.order - b.order);
}

export function findService(practice: string | undefined, id: string | undefined): Service | undefined {
  return SERVICES.find((s) => s.practice === practice && s.id === id);
}

/** Resolves a `practice/id` reference, as used by insights and the contact form. */
export function serviceByRef(ref: string | null | undefined): Service | undefined {
  if (!ref) return undefined;
  const [practice, id] = ref.split('/');
  return findService(practice, id);
}

export function refOf(service: Service): string {
  return `${service.practice}/${service.id}`;
}

export function findInsight(id: string | undefined): Insight | undefined {
  return INSIGHTS.find((i) => i.id === id);
}

export function insightsInOrder(): readonly Insight[] {
  return [...INSIGHTS].sort((a, b) => a.order - b.order);
}

/** Lower-case, accent-free text for search. */
export function normalize(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
}

/** Services matching a free-text query in one language (title, description, phase, deliverables and tags). */
export function searchServices(
  services: readonly Service[],
  query: string,
  lang: Lang,
): readonly Service[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return services;
  return services.filter((s) => {
    const haystack = normalize(
      [s.title, s.description, s.phase, ...s.deliverables, ...s.tags].map((t) => t[lang]).join(' '),
    );
    return words.every((w) => haystack.includes(w));
  });
}
