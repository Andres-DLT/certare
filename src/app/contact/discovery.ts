import { FIREBASE_WEB_CONFIG } from '../config';
import { serviceByRef } from '../content/catalog';
import { UI } from '../content/copy';
import { practiceById } from '../content/practices';
import { Lang } from '../content/types';

export interface DiscoveryForm {
  name: string;
  email: string;
  company: string;
  /** Practice id, or '' when the visitor is not sure yet. */
  interest: string;
  /** Service reference (`practice/id`) when the visitor came from a service page. */
  serviceRef: string;
  timeline: string;
  description: string;
  consent: boolean;
}

export type DiscoveryErrors = Partial<Record<'name' | 'email' | 'description' | 'consent', string>>;

/** Document written to `discovery-requests`; must match the Firestore rules of the project. */
export interface DiscoveryRequest {
  name: string;
  email: string;
  message: string;
  status: 'new';
}

export const LIMITS = { nameMin: 2, nameMax: 100, emailMax: 254, descriptionMin: 20, descriptionMax: 1200, messageMax: 1500 };
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function emptyForm(serviceRef = ''): DiscoveryForm {
  const service = serviceByRef(serviceRef);
  return {
    name: '',
    email: '',
    company: '',
    interest: service?.practice ?? '',
    serviceRef: service ? serviceRef : '',
    timeline: '',
    description: '',
    consent: false,
  };
}

export function validateStep(step: number, form: DiscoveryForm, lang: Lang): DiscoveryErrors {
  const e = UI.contact.errors;
  const errors: DiscoveryErrors = {};
  if (step === 0 || step === 2) {
    const name = form.name.trim();
    if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax) errors.name = e.name[lang];
    const email = form.email.trim();
    if (!EMAIL.test(email) || email.length > LIMITS.emailMax) errors.email = e.email[lang];
  }
  if (step === 1 || step === 2) {
    const d = form.description.trim();
    if (d.length < LIMITS.descriptionMin) errors.description = e.description[lang];
    else if (d.length > LIMITS.descriptionMax) errors.description = e.descriptionLong[lang];
  }
  if (step === 2 && !form.consent) errors.consent = e.consent[lang];
  return errors;
}

/** Human-readable summary lines for the review step and the stored message. */
export function summaryLines(form: DiscoveryForm, lang: Lang): { label: string; value: string }[] {
  const c = UI.contact;
  const service = serviceByRef(form.serviceRef);
  const practice = practiceById(form.interest);
  const timeline = c.timelines.find((t) => t.id === form.timeline);
  const lines = [
    { label: c.name[lang], value: form.name.trim() },
    { label: c.emailShort[lang], value: form.email.trim().toLowerCase() },
  ];
  if (form.company.trim()) lines.push({ label: c.companyShort[lang], value: form.company.trim() });
  lines.push({ label: c.interest[lang], value: practice ? practice.name[lang] : c.interestUnsure[lang] });
  if (service) lines.push({ label: c.selectedService[lang], value: service.title[lang] });
  if (timeline) lines.push({ label: c.timeline[lang], value: timeline.label[lang] });
  return lines;
}

/** Builds the stored request. Context goes first, then the visitor's description, within the rule's limit. */
export function buildRequest(form: DiscoveryForm, lang: Lang): DiscoveryRequest {
  const context = summaryLines(form, lang)
    .slice(2)
    .map((l) => `${l.label}: ${l.value}`);
  context.push(`Idioma / Language: ${lang}`);
  const header = context.join('\n') + '\n\n';
  const description = form.description.trim().slice(0, LIMITS.messageMax - header.length);
  return {
    name: form.name.trim().slice(0, LIMITS.nameMax),
    email: form.email.trim().toLowerCase(),
    message: header + description,
    status: 'new',
  };
}

/** Sends the request to Firestore. Loaded on demand so the SDK stays out of the initial bundle. */
export async function submitRequest(request: DiscoveryRequest): Promise<void> {
  const [{ initializeApp, getApps }, { getFirestore, addDoc, collection, serverTimestamp }] = await Promise.all([
    import('firebase/app'),
    import('firebase/firestore/lite'),
  ]);
  const app = getApps()[0] ?? initializeApp(FIREBASE_WEB_CONFIG);
  await addDoc(collection(getFirestore(app), 'discovery-requests'), { ...request, createdAt: serverTimestamp() });
}
