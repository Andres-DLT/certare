import { LANGS } from '../content/types';
import { PAGE_PATHS, PageKey, href, isLang, otherLang } from './paths';

describe('localised paths', () => {
  it('builds absolute paths in each language', () => {
    expect(href('es', 'home')).toBe('/es');
    expect(href('en', 'home')).toBe('/en');
    expect(href('es', 'services')).toBe('/es/servicios');
    expect(href('en', 'process')).toBe('/en/how-we-work');
    expect(href('es', 'service', { practice: 'ai', id: 'llm-integration' })).toBe('/es/servicios/ai/llm-integration');
    expect(href('en', 'insight', { id: 'evaluating-ai-systems' })).toBe('/en/insights/evaluating-ai-systems');
  });

  it('fails loudly when a parameter is missing', () => {
    expect(() => href('es', 'service', { practice: 'ai' })).toThrowError(/id/);
  });

  it('keeps the same parameters in both languages, so the language switch always works', () => {
    for (const key of Object.keys(PAGE_PATHS) as PageKey[]) {
      const params = LANGS.map((l) => (PAGE_PATHS[key][l].match(/:\w+/g) ?? []).join());
      expect(new Set(params).size, key).toBe(1);
    }
  });

  it('never reuses a path for two pages in the same language', () => {
    for (const l of LANGS) {
      const paths = Object.values(PAGE_PATHS).map((p) => p[l]);
      expect(new Set(paths).size).toBe(paths.length);
    }
  });

  it('recognises languages and switches between them', () => {
    expect(isLang('es')).toBe(true);
    expect(isLang('fr')).toBe(false);
    expect(isLang(undefined)).toBe(false);
    expect(otherLang('es')).toBe('en');
    expect(otherLang('en')).toBe('es');
  });
});
