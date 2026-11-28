import { findService, searchServices, serviceByRef, servicesOf } from './catalog';
import { UI } from './copy';
import { INSIGHTS } from './insights';
import { PRACTICES } from './practices';
import { PRIVACY } from './privacy';
import { SERVICES } from './services';
import { L10n, LANGS } from './types';

/** Collects every { es, en } pair in a value, with its path, for the completeness check. */
function l10nPairs(value: unknown, path = ''): { path: string; text: L10n }[] {
  if (!value || typeof value !== 'object') return [];
  const keys = Object.keys(value);
  if (keys.length === 2 && keys.includes('es') && keys.includes('en')) return [{ path, text: value as L10n }];
  return Object.entries(value).flatMap(([k, v]) => l10nPairs(v, `${path}.${k}`));
}

describe('catalog content', () => {
  it('has the 60 services, spread across the five practices', () => {
    expect(SERVICES.length).toBe(60);
    const counts = Object.fromEntries(PRACTICES.map((p) => [p.id, servicesOf(p.id).length]));
    expect(counts).toEqual({ ai: 10, web: 10, mobile: 10, testing: 20, training: 10 });
  });

  it('gives every service a unique, URL-safe id within its practice', () => {
    for (const p of PRACTICES) {
      const ids = servicesOf(p.id).map((s) => s.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it('describes what each service delivers or includes', () => {
    for (const s of SERVICES) expect(s.deliverables.length + s.tags.length).toBeGreaterThan(0);
  });

  it('links each insight only to services that exist', () => {
    expect(INSIGHTS.length).toBe(3);
    for (const i of INSIGHTS) {
      expect(i.related.length).toBeGreaterThan(0);
      for (const ref of i.related) expect(serviceByRef(ref), ref).toBeDefined();
    }
  });

  it('has text in Spanish and English everywhere', () => {
    const pairs = [
      ...l10nPairs(SERVICES, 'services'),
      ...l10nPairs(INSIGHTS, 'insights'),
      ...l10nPairs(PRACTICES, 'practices'),
      ...l10nPairs(PRIVACY, 'privacy'),
      ...l10nPairs(UI, 'ui'),
    ];
    expect(pairs.length).toBeGreaterThan(500);
    const empty = pairs.filter(({ text }) => LANGS.some((l) => !text[l]?.trim())).map((p) => p.path);
    expect(empty).toEqual([]);
  });
});

describe('catalog helpers', () => {
  it('finds a service by practice and id, and by reference', () => {
    expect(findService('ai', 'rag-systems')?.title.en).toBe('RAG & Knowledge Systems');
    expect(findService('web', 'rag-systems')).toBeUndefined();
    expect(serviceByRef('ai/rag-systems')).toBe(findService('ai', 'rag-systems'));
    expect(serviceByRef('nope')).toBeUndefined();
    expect(serviceByRef('')).toBeUndefined();
  });

  it('searches in the chosen language, ignoring case and accents', () => {
    const es = searchServices(SERVICES, 'integracion llm', 'es').map((s) => s.id);
    expect(es).toContain('llm-integration');
    const en = searchServices(SERVICES, 'PLAYWRIGHT', 'en').map((s) => s.id);
    expect(en.length).toBeGreaterThan(0);
    expect(searchServices(SERVICES, '   ', 'es').length).toBe(60);
    expect(searchServices(SERVICES, 'zzzz-nothing', 'es')).toEqual([]);
  });
});
