export const LANGS = ['es', 'en'] as const;
export type Lang = (typeof LANGS)[number];

/** A string in every supported language. */
export type L10n = Readonly<Record<Lang, string>>;

export type PracticeId = 'ai' | 'web' | 'mobile' | 'testing' | 'training';

export interface Practice {
  readonly id: PracticeId;
  readonly name: L10n;
  readonly title: L10n;
  readonly summary: L10n;
  /** Marker colour, used only as a small dot. */
  readonly dot: string;
}

export interface Service {
  /** URL slug, unique within its practice. */
  readonly id: string;
  readonly practice: PracticeId;
  readonly order: number;
  /** Lifecycle phase, or the testing category for testing services. */
  readonly phase: L10n;
  readonly title: L10n;
  readonly description: L10n;
  readonly deliverables: readonly L10n[];
  readonly tags: readonly L10n[];
}

export interface Insight {
  readonly id: string;
  readonly order: number;
  readonly title: L10n;
  readonly excerpt: L10n;
  /** Body paragraphs; the last one lists the sources. */
  readonly body: readonly L10n[];
  readonly tags: readonly L10n[];
  readonly readingMinutes: number;
  /** Ids of related services, as `practice/id`. */
  readonly related: readonly string[];
}
