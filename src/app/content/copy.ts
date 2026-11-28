import { L10n } from './types';

/** Interface and page copy in Spanish and English. Catalog text lives in services.ts and insights.ts. */
export const UI = {
  skip: { es: 'Saltar al contenido', en: 'Skip to content' },
  brandTagline: {
    es: 'IA y software que funcionan en producción',
    en: 'AI and software that work in production',
  },
  location: {
    es: 'Con base en México, trabajando con equipos de LATAM, EE. UU. y Europa',
    en: 'Based in Mexico, working with teams across LATAM, the US and Europe',
  },

  nav: {
    label: { es: 'Principal', en: 'Main' },
    ai: { es: 'IA', en: 'AI' },
    services: { es: 'Servicios', en: 'Services' },
    process: { es: 'Cómo trabajamos', en: 'How we work' },
    insights: { es: 'Artículos', en: 'Insights' },
    about: { es: 'Sobre Certare', en: 'About' },
    cta: { es: 'Agenda una llamada', en: 'Book a call' },
    menu: { es: 'Menú', en: 'Menu' },
    switchTo: { es: 'English', en: 'Español' },
    switchToLabel: { es: 'Ver esta página en inglés', en: 'Ver esta página en español' },
  },

  footer: {
    label: { es: 'Pie de página', en: 'Footer' },
    privacy: { es: 'Aviso de privacidad', en: 'Privacy notice' },
    contact: { es: 'Contacto', en: 'Contact' },
  },

  common: {
    bookDiscovery: { es: 'Agenda una llamada de descubrimiento', en: 'Book a discovery call' },
    allServices: { es: 'Ver los 60 servicios', en: 'See all 60 services' },
    seeServices: { es: 'Ver servicios', en: 'See services' },
    services: { es: 'servicios', en: 'services' },
    read: { es: 'Leer', en: 'Read' },
    readArticle: { es: 'Leer el artículo', en: 'Read the article' },
    minutes: { es: 'min de lectura', en: 'min read' },
    deliverables: { es: 'Entregables', en: 'Deliverables' },
    includes: { es: 'Incluye', en: 'Includes' },
    related: { es: 'Servicios relacionados', en: 'Related services' },
    placeholder: { es: 'Pendiente', en: 'To be added' },
  },

  home: {
    eyebrow: { es: 'Consultora tecnológica · Agencia de IA', en: 'Technology consultancy · AI agency' },
    title: {
      es: 'IA que funciona en producción, con la ingeniería que la respalda.',
      en: 'AI that works in production, with the engineering to back it.',
    },
    lead: {
      es: 'Diseñamos, construimos y probamos productos con IA —agentes, RAG e integraciones con LLM— y el software web y móvil que los sostiene. Con los riesgos a la vista desde el primer día.',
      en: 'We design, build and test AI products — agents, RAG and LLM integrations — and the web and mobile software that carries them. With the risks in plain sight from day one.',
    },
    handoffTitle: { es: 'Lo que entregamos · Integración de LLM', en: 'What we hand over · LLM integration' },
    handoff: [
      { es: 'Funciones con LLM integradas', en: 'Integrated LLM features' },
      { es: 'Políticas de guardrails', en: 'Guardrail policies' },
      { es: 'Control de costos', en: 'Cost controls' },
      { es: 'Dataset de referencia', en: 'Golden dataset' },
      { es: 'Gates de regresión en cada cambio', en: 'Regression gates on every change' },
    ] as readonly L10n[],
    handoffNote: {
      es: 'Cada entregable se revisa contigo antes de pasar a la siguiente fase.',
      en: 'You review every deliverable before we move to the next phase.',
    },
    facts: [
      { value: '60', label: { es: 'servicios en el catálogo', en: 'services in the catalog' } },
      { value: '5', label: { es: 'prácticas: IA, web, móvil, pruebas y capacitación', en: 'practices: AI, web, mobile, testing and training' } },
      { value: '3', label: { es: 'pasos para pedir una propuesta', en: 'steps to request a proposal' } },
      { value: 'MX', label: { es: 'con base en México, trabajando con LATAM, EE. UU. y Europa', en: 'based in Mexico, working with LATAM, the US and Europe' } },
    ] as readonly { value: string; label: L10n }[],
    aiEyebrow: { es: '01 / Inteligencia artificial', en: '01 / Artificial intelligence' },
    aiText: {
      es: 'Funciones con LLM, agentes y sistemas RAG: evaluados, sometidos a red teaming y gobernados antes de llegar a tus usuarios.',
      en: 'LLM features, agents and RAG systems: evaluated, red-teamed and governed before they reach your users.',
    },
    aiAll: { es: 'Ver los 10 servicios de IA', en: 'See all 10 AI services' },
    engEyebrow: { es: '02 / La ingeniería que la respalda', en: '02 / The engineering behind it' },
    engTitle: { es: 'Software que tiene que funcionar', en: 'Software that has to work' },
    engText: {
      es: 'La IA solo sirve si el producto que la rodea aguanta. Por eso las mismas personas diseñan, construyen y prueban la web, la app y la integración.',
      en: 'AI is only useful if the product around it holds up. That is why the same people design, build and test the web app, the mobile app and the integration.',
    },
    processEyebrow: { es: '03 / Cómo trabajamos', en: '03 / How we work' },
    casesEyebrow: { es: '04 / Casos', en: '04 / Case studies' },
    casesTitle: { es: 'Problema, solución y resultado.', en: 'Problem, solution and result.' },
    casesText: {
      es: 'Publicamos casos solo con datos verificables y con permiso del cliente. Los primeros están en preparación.',
      en: 'We publish case studies only with verifiable data and the client’s permission. The first ones are being prepared.',
    },
    insightsEyebrow: { es: '05 / Artículos', en: '05 / Insights' },
    insightsTitle: { es: 'Lo que estamos aprendiendo', en: 'What we are learning' },
    aboutEyebrow: { es: '06 / Sobre Certare', en: '06 / About Certare' },
    contactEyebrow: { es: '07 / Contacto', en: '07 / Contact' },
  },

  process: {
    title: { es: 'Cada fase termina en algo que puedes revisar.', en: 'Every phase ends in something you can review.' },
    lead: {
      es: 'Trabajamos por fases cortas. Al final de cada una recibes un entregable concreto y decides si seguimos, ajustamos o paramos.',
      en: 'We work in short phases. Each one ends with a concrete deliverable, and you decide whether we continue, adjust or stop.',
    },
    deliverable: { es: 'Entregable', en: 'Deliverable' },
    scopeNote: {
      es: 'El alcance y los plazos finales se confirman en la llamada inicial.',
      en: 'Final scope and timeline are confirmed in the discovery call.',
    },
    steps: [
      {
        title: { es: 'Descubrimiento', en: 'Discovery' },
        text: {
          es: 'Objetivos, usuarios, riesgos y restricciones, convertidos en un plan con hitos y estimación.',
          en: 'Goals, users, risks and constraints, turned into a plan with milestones and estimates.',
        },
        out: { es: 'hoja de ruta', en: 'roadmap' },
      },
      {
        title: { es: 'Prototipo', en: 'Prototype' },
        text: {
          es: 'Validamos la idea con un prototipo antes de escribir código de producción.',
          en: 'We validate the idea with a prototype before writing production code.',
        },
        out: { es: 'prototipo navegable', en: 'clickable prototype' },
      },
      {
        title: { es: 'Construcción', en: 'Build' },
        text: {
          es: 'Entregas versionadas, con pruebas automáticas en cada cambio.',
          en: 'Versioned releases, with automated tests on every change.',
        },
        out: { es: 'builds y suites de pruebas', en: 'builds and test suites' },
      },
      {
        title: { es: 'Evaluación', en: 'Evaluation' },
        text: {
          es: 'Para la IA: datasets de referencia, evals y red teaming antes de salir.',
          en: 'For AI: golden datasets, evals and red teaming before launch.',
        },
        out: { es: 'informe de evaluación', en: 'evaluation report' },
      },
      {
        title: { es: 'Operación', en: 'Operation' },
        text: {
          es: 'Monitoreo, correcciones priorizadas e informes mensuales.',
          en: 'Monitoring, prioritised fixes and monthly reports.',
        },
        out: { es: 'informe mensual', en: 'monthly report' },
      },
    ] as readonly { title: L10n; text: L10n; out: L10n }[],
  },

  about: {
    title: { es: 'Riesgos a la vista, sin promesas vacías.', en: 'Risks in plain sight, no empty promises.' },
    lead: {
      es: 'Certare es una consultora tecnológica y agencia de IA. Integramos IA en productos reales y construimos y probamos la web, la app y la infraestructura que la hacen funcionar.',
      en: 'Certare is a technology consultancy and AI agency. We bring AI into real products, and we build and test the web, mobile and infrastructure that make it work.',
    },
    practicesTitle: { es: 'Cinco prácticas, un solo equipo', en: 'Five practices, one team' },
    principles: [
      {
        title: { es: 'Nada inventado', en: 'Nothing made up' },
        text: {
          es: 'No publicamos métricas, clientes ni testimonios que no podamos verificar.',
          en: 'We do not publish metrics, clients or testimonials we cannot verify.',
        },
      },
      {
        title: { es: 'Riesgos a la vista', en: 'Risks in plain sight' },
        text: {
          es: 'Cada propuesta dice qué puede salir mal y cómo lo vamos a medir.',
          en: 'Every proposal says what could go wrong and how we will measure it.',
        },
      },
      {
        title: { es: 'Tu equipo aprende', en: 'Your team learns' },
        text: {
          es: 'Documentamos y capacitamos para que no dependas de nosotros.',
          en: 'We document and train so you do not depend on us.',
        },
      },
    ] as readonly { title: L10n; text: L10n }[],
  },

  services: {
    title: { es: 'Servicios', en: 'Services' },
    lead: {
      es: 'Explora 60 servicios de IA, web, móvil, pruebas y capacitación. Abre uno para ver su alcance y entregables, y cuéntanos de tu proyecto.',
      en: 'Browse 60 services across AI, web, mobile, testing and training. Open one to see its scope and deliverables, then tell us about your project.',
    },
    searchLabel: { es: 'Buscar servicios', en: 'Search services' },
    searchPlaceholder: { es: 'Por ejemplo: RAG, Playwright, iOS…', en: 'For example: RAG, Playwright, iOS…' },
    filterLabel: { es: 'Filtrar por práctica', en: 'Filter by practice' },
    all: { es: 'Todas', en: 'All' },
    results: { es: 'servicios', en: 'services' },
    empty: { es: 'Ningún servicio coincide con tu búsqueda.', en: 'No service matches your search.' },
    clear: { es: 'Quitar filtros', en: 'Clear filters' },
  },

  service: {
    ask: { es: 'Pide una propuesta para este servicio', en: 'Request a proposal for this service' },
    more: { es: 'Más servicios de', en: 'More services in' },
    notFound: { es: 'Este servicio no existe o cambió de nombre.', en: 'This service does not exist or was renamed.' },
  },

  insights: {
    title: { es: 'Artículos', en: 'Insights' },
    lead: {
      es: 'Notas cortas sobre calidad, IA en producción y cómo cambian los equipos de software. Cada una cita sus fuentes.',
      en: 'Short notes on quality, AI in production and how software teams are changing. Each one cites its sources.',
    },
    back: { es: 'Todos los artículos', en: 'All insights' },
    notFound: { es: 'Este artículo no existe.', en: 'This article does not exist.' },
  },

  contact: {
    title: { es: 'Cuéntanos qué quieres construir.', en: 'Tell us what you want to build.' },
    lead: {
      es: 'Tres pasos, unos minutos. Te respondemos con una propuesta de alcance, no con una venta.',
      en: 'Three steps, a few minutes. We reply with a scoping proposal, not a sales pitch.',
    },
    writeInstead: { es: '¿Prefieres escribir?', en: 'Prefer to write?' },
    steps: [
      { es: 'Tú', en: 'You' },
      { es: 'Tu proyecto', en: 'Your project' },
      { es: 'Revisión', en: 'Review' },
    ] as readonly L10n[],
    stepOf: { es: 'Paso', en: 'Step' },
    name: { es: 'Nombre', en: 'Name' },
    email: { es: 'Email de trabajo', en: 'Work email' },
    company: { es: 'Empresa (opcional)', en: 'Company (optional)' },
    emailShort: { es: 'Email', en: 'Email' },
    companyShort: { es: 'Empresa', en: 'Company' },
    interest: { es: '¿Qué te interesa?', en: 'What are you interested in?' },
    interestUnsure: { es: 'Aún no lo sé', en: 'Not sure yet' },
    selectedService: { es: 'Servicio seleccionado', en: 'Selected service' },
    timeline: { es: '¿Para cuándo?', en: 'When do you need it?' },
    timelines: [
      { id: 'asap', label: { es: 'Lo antes posible', en: 'As soon as possible' } },
      { id: '1-3m', label: { es: 'En 1 a 3 meses', en: 'In 1 to 3 months' } },
      { id: '3-6m', label: { es: 'En 3 a 6 meses', en: 'In 3 to 6 months' } },
      { id: 'exploring', label: { es: 'Solo estoy explorando', en: 'Just exploring' } },
    ] as readonly { id: string; label: L10n }[],
    description: { es: 'Describe el proyecto', en: 'Describe the project' },
    descriptionHint: {
      es: 'Qué quieres lograr, qué tienes hoy y qué te preocupa. Entre 20 y 1200 caracteres.',
      en: 'What you want to achieve, what you have today and what worries you. 20 to 1200 characters.',
    },
    consent: { es: 'Leí el aviso de privacidad y acepto que usen estos datos para responder mi solicitud.', en: 'I have read the privacy notice and agree to these details being used to answer my request.' },
    next: { es: 'Continuar', en: 'Continue' },
    back: { es: 'Atrás', en: 'Back' },
    edit: { es: 'Editar', en: 'Edit' },
    submit: { es: 'Enviar solicitud', en: 'Send request' },
    sending: { es: 'Enviando…', en: 'Sending…' },
    sentTitle: { es: 'Solicitud enviada', en: 'Request sent' },
    sentText: {
      es: 'Gracias. Revisamos tu solicitud y te escribimos al email que nos diste.',
      en: 'Thank you. We will review your request and write to the email you gave us.',
    },
    errorText: {
      es: 'No pudimos enviar la solicitud. Revisa tu conexión e inténtalo de nuevo.',
      en: 'We could not send your request. Check your connection and try again.',
    },
    errors: {
      name: { es: 'Escribe tu nombre (de 2 a 100 caracteres).', en: 'Enter your name (2 to 100 characters).' },
      email: { es: 'Escribe un email válido.', en: 'Enter a valid email.' },
      description: { es: 'Describe el proyecto con al menos 20 caracteres.', en: 'Describe the project in at least 20 characters.' },
      descriptionLong: { es: 'La descripción no puede pasar de 1200 caracteres.', en: 'The description cannot exceed 1200 characters.' },
      consent: { es: 'Necesitamos tu consentimiento para responder.', en: 'We need your consent to reply.' },
    },
  },

  notFound: {
    title: { es: 'No encontramos esta página', en: 'We could not find this page' },
    text: { es: 'Puede que el enlace esté mal escrito o que la página haya cambiado.', en: 'The link may be mistyped, or the page may have moved.' },
    home: { es: 'Volver al inicio', en: 'Back to the home page' },
  },

  meta: {
    home: {
      title: { es: 'Certare · Consultora tecnológica y agencia de IA', en: 'Certare · Technology consultancy and AI agency' },
      description: {
        es: 'IA que funciona en producción: agentes, RAG e integraciones con LLM, con la ingeniería web, móvil y de pruebas que la respalda.',
        en: 'AI that works in production: agents, RAG and LLM integrations, with the web, mobile and testing engineering to back it.',
      },
    },
    services: {
      title: { es: 'Servicios', en: 'Services' },
      description: {
        es: 'Explora 60 servicios de IA, web, móvil, pruebas y capacitación, con su alcance y entregables.',
        en: 'Browse 60 services across AI, web, mobile, testing and training, with their scope and deliverables.',
      },
    },
    process: {
      title: { es: 'Cómo trabajamos', en: 'How we work' },
      description: {
        es: 'Cinco fases cortas, cada una con un entregable que puedes revisar: descubrimiento, prototipo, construcción, evaluación y operación.',
        en: 'Five short phases, each with a deliverable you can review: discovery, prototype, build, evaluation and operation.',
      },
    },
    insights: {
      title: { es: 'Artículos', en: 'Insights' },
      description: {
        es: 'Notas sobre calidad de software, IA en producción y evaluación de LLM, con fuentes.',
        en: 'Notes on software quality, AI in production and LLM evaluation, with sources.',
      },
    },
    about: {
      title: { es: 'Sobre Certare', en: 'About Certare' },
      description: {
        es: 'Certare es una consultora tecnológica y agencia de IA con base en México. Riesgos a la vista, sin promesas vacías.',
        en: 'Certare is a technology consultancy and AI agency based in Mexico. Risks in plain sight, no empty promises.',
      },
    },
    contact: {
      title: { es: 'Contacto', en: 'Contact' },
      description: {
        es: 'Cuéntanos qué quieres construir. Tres pasos y te respondemos con una propuesta de alcance.',
        en: 'Tell us what you want to build. Three steps, and we reply with a scoping proposal.',
      },
    },
    privacy: {
      title: { es: 'Aviso de privacidad', en: 'Privacy notice' },
      description: {
        es: 'Aviso de privacidad de Certare para las solicitudes enviadas a través del sitio.',
        en: 'Certare’s privacy notice for requests sent through this site.',
      },
    },
    notFound: {
      title: { es: 'Página no encontrada', en: 'Page not found' },
      description: { es: 'Esta página no existe.', en: 'This page does not exist.' },
    },
  },
};
