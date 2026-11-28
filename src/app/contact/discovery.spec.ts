import { DiscoveryForm, LIMITS, buildRequest, emptyForm, summaryLines, validateStep } from './discovery';

const valid: DiscoveryForm = {
  name: '  Ana López ',
  email: ' Ana@Example.COM ',
  company: 'Acme',
  interest: 'ai',
  serviceRef: 'ai/rag-systems',
  timeline: '1-3m',
  description: 'Queremos un asistente que responda con nuestros manuales internos.',
  consent: true,
};

/** The constraints of the `discovery-requests` create rule deployed to the Firebase project. */
function acceptedByRules(doc: Record<string, unknown>): boolean {
  const keys = Object.keys(doc);
  const allowed = ['uid', 'name', 'email', 'message', 'status', 'createdAt'];
  const name = doc['name'] as string;
  const email = doc['email'] as string;
  const message = doc['message'] as string;
  return (
    keys.every((k) => allowed.includes(k)) &&
    ['name', 'email', 'message', 'status'].every((k) => keys.includes(k)) &&
    doc['status'] === 'new' &&
    name.length >= 2 && name.length <= 100 &&
    email.length <= 254 && /^[^@ ]+@[^@ ]+\.[^@ ]+$/.test(email) &&
    message.length >= 15 && message.length <= 1500
  );
}

describe('discovery form', () => {
  it('starts empty, preselecting the service the visitor came from', () => {
    expect(emptyForm()).toMatchObject({ interest: '', serviceRef: '', consent: false });
    expect(emptyForm('ai/rag-systems')).toMatchObject({ interest: 'ai', serviceRef: 'ai/rag-systems' });
    expect(emptyForm('ai/does-not-exist')).toMatchObject({ interest: '', serviceRef: '' });
  });

  it('validates each step in the visitor’s language', () => {
    const blank = emptyForm();
    expect(Object.keys(validateStep(0, blank, 'es'))).toEqual(['name', 'email']);
    expect(validateStep(0, { ...blank, name: 'A', email: 'nope' }, 'en').email).toBe('Enter a valid email.');
    expect(Object.keys(validateStep(1, blank, 'es'))).toEqual(['description']);
    expect(validateStep(1, { ...blank, description: 'x'.repeat(LIMITS.descriptionMax + 1) }, 'es').description).toContain('1200');
    expect(Object.keys(validateStep(2, { ...valid, consent: false }, 'es'))).toEqual(['consent']);
    expect(validateStep(2, valid, 'es')).toEqual({});
  });

  it('summarises the request for the review step', () => {
    const lines = summaryLines(valid, 'es').map((l) => `${l.label}: ${l.value}`);
    expect(lines).toContain('Email: ana@example.com');
    expect(lines).toContain('Servicio seleccionado: RAG y sistemas de conocimiento');
    expect(lines).toContain('¿Para cuándo?: En 1 a 3 meses');
  });

  it('builds a document the Firestore rules accept', () => {
    const doc = buildRequest(valid, 'es');
    expect(doc.name).toBe('Ana López');
    expect(doc.email).toBe('ana@example.com');
    expect(doc.message).toContain('Queremos un asistente');
    expect(doc.message).toContain('Idioma / Language: es');
    expect(acceptedByRules({ ...doc, createdAt: 'server time' })).toBe(true);
  });

  it('keeps the message within the rule limit even with the longest description', () => {
    const doc = buildRequest({ ...valid, company: 'C'.repeat(120), description: 'd'.repeat(LIMITS.descriptionMax) }, 'en');
    expect(doc.message.length).toBeLessThanOrEqual(LIMITS.messageMax);
    expect(acceptedByRules({ ...doc, createdAt: 'server time' })).toBe(true);
  });
});
