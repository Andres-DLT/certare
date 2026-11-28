import { Practice, PracticeId } from './types';

/** The five practices, in the order the site presents them: AI first, then the engineering behind it. */
export const PRACTICES: readonly Practice[] = [
  {
    id: 'ai',
    name: { es: 'IA', en: 'AI' },
    title: { es: 'IA en la que puedes confiar en producción', en: 'AI you can trust in production' },
    summary: {
      es: 'Funciones con LLM, agentes y sistemas RAG: evaluados, sometidos a red teaming y gobernados para producción.',
      en: 'LLM features, agents and RAG systems — evaluated, red-teamed and governed for production.',
    },
    dot: '#9d85ff',
  },
  {
    id: 'web',
    name: { es: 'Web', en: 'Web' },
    title: { es: 'Plataformas web que aguantan', en: 'Web platforms that hold up' },
    summary: {
      es: 'Plataformas web y APIs con cobertura end-to-end automatizada integrada a tu pipeline.',
      en: 'Web platforms and APIs with automated end-to-end coverage wired into your pipeline.',
    },
    dot: '#5aa7e8',
  },
  {
    id: 'mobile',
    name: { es: 'Móvil', en: 'Mobile' },
    title: { es: 'Aplicaciones móviles sin sorpresas', en: 'Mobile apps without surprises' },
    summary: {
      es: 'Aplicaciones para iOS y Android, probadas en dispositivos reales, publicadas en las tiendas sin sorpresas.',
      en: 'Apps for iOS and Android, tested on real devices, published to the stores without surprises.',
    },
    dot: '#4cc38a',
  },
  {
    id: 'testing',
    name: { es: 'Pruebas', en: 'Testing' },
    title: { es: 'Una práctica de pruebas para todo el stack', en: 'One testing practice, whole stack' },
    summary: {
      es: 'Pruebas manuales, automatización, API, rendimiento y controles de CI/CD en todo tu stack.',
      en: 'Manual, automation, API, performance and CI/CD quality gates across your whole stack.',
    },
    dot: '#e5944a',
  },
  {
    id: 'training',
    name: { es: 'Capacitación', en: 'Training' },
    title: { es: 'Equipos que suben de nivel', en: 'Teams that level up' },
    summary: {
      es: 'Cursos prácticos, bootcamps y mentoría en QA, desarrollo y operaciones de TI, construidos sobre tu stack y no con diapositivas genéricas.',
      en: 'Hands-on courses, bootcamps and mentoring across QA, development and IT operations — built around your stack, not generic slides.',
    },
    dot: '#c9a27a',
  },
];

export function practiceById(id: string): Practice | undefined {
  return PRACTICES.find((p) => p.id === id);
}

export function isPracticeId(id: string | null | undefined): id is PracticeId {
  return !!id && PRACTICES.some((p) => p.id === id);
}
