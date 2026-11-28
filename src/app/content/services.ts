// Content of the Certare catalog in Spanish and English.
// Edit the text here; the site and the tests read it from this file.
import { Service } from './types';

export const SERVICES: readonly Service[] = [
  {
    "id": "ai-opportunity-assessment",
    "practice": "ai",
    "order": 1,
    "phase": {
      "es": "Descubrimiento",
      "en": "Discovery"
    },
    "title": {
      "es": "Evaluación de oportunidades de IA",
      "en": "AI Opportunity Assessment"
    },
    "description": {
      "es": "Mapeo de casos de uso, análisis de viabilidad y ROI para encontrar dónde la IA realmente rinde antes de invertir en construirla.",
      "en": "Use-case mapping, feasibility and ROI analysis to find where AI actually pays off before investing in build."
    },
    "deliverables": [
      {
        "es": "Lista corta de casos de uso",
        "en": "Use-case shortlist"
      },
      {
        "es": "Matriz de viabilidad",
        "en": "Feasibility matrix"
      },
      {
        "es": "Estimación de ROI",
        "en": "ROI estimate"
      }
    ],
    "tags": [
      {
        "es": "Descubrimiento",
        "en": "Discovery"
      },
      {
        "es": "Estrategia",
        "en": "Strategy"
      },
      {
        "es": "ROI",
        "en": "ROI"
      }
    ]
  },
  {
    "id": "llm-integration",
    "practice": "ai",
    "order": 2,
    "phase": {
      "es": "Integración",
      "en": "Integration"
    },
    "title": {
      "es": "Integración de LLM",
      "en": "LLM Integration"
    },
    "description": {
      "es": "Integración en producción de modelos de lenguaje en productos nuevos o existentes, con guardrails desde el primer día.",
      "en": "Production integration of large language models into new or existing products, with guardrails from day one."
    },
    "deliverables": [
      {
        "es": "Funciones con LLM integradas",
        "en": "Integrated LLM features"
      },
      {
        "es": "Políticas de guardrails",
        "en": "Guardrail policies"
      },
      {
        "es": "Controles de costos",
        "en": "Cost controls"
      }
    ],
    "tags": [
      {
        "es": "LLM",
        "en": "LLM"
      },
      {
        "es": "Integración",
        "en": "Integration"
      },
      {
        "es": "Chatbots",
        "en": "Chatbots"
      }
    ]
  },
  {
    "id": "rag-systems",
    "practice": "ai",
    "order": 3,
    "phase": {
      "es": "Integración",
      "en": "Integration"
    },
    "title": {
      "es": "RAG y sistemas de conocimiento",
      "en": "RAG & Knowledge Systems"
    },
    "description": {
      "es": "Pipelines de generación aumentada por recuperación sobre tus propios documentos, con bases vectoriales, anclaje en fuentes y respuestas con citas.",
      "en": "Retrieval-augmented pipelines over your own documents, with vector stores, grounding and cited answers."
    },
    "deliverables": [
      {
        "es": "Pipeline RAG",
        "en": "RAG pipeline"
      },
      {
        "es": "Índice vectorial",
        "en": "Vector index"
      },
      {
        "es": "Respuestas fundamentadas",
        "en": "Grounded answers"
      }
    ],
    "tags": [
      {
        "es": "RAG",
        "en": "RAG"
      },
      {
        "es": "BD vectorial",
        "en": "Vector DB"
      },
      {
        "es": "Conocimiento",
        "en": "Knowledge"
      }
    ]
  },
  {
    "id": "ai-agents",
    "practice": "ai",
    "order": 4,
    "phase": {
      "es": "Integración",
      "en": "Integration"
    },
    "title": {
      "es": "Agentes de IA y flujos de trabajo",
      "en": "AI Agents & Workflows"
    },
    "description": {
      "es": "Flujos de trabajo de agentes con uso de herramientas y puntos de control con intervención humana para tareas de varios pasos.",
      "en": "Agent workflows with tool use and human-in-the-loop checkpoints for multi-step tasks."
    },
    "deliverables": [
      {
        "es": "Flujos de trabajo de agentes",
        "en": "Agent workflows"
      },
      {
        "es": "Integraciones de herramientas",
        "en": "Tool integrations"
      },
      {
        "es": "Puntos de control de aprobación",
        "en": "Approval checkpoints"
      }
    ],
    "tags": [
      {
        "es": "Agentes",
        "en": "Agents"
      },
      {
        "es": "Automatización",
        "en": "Automation"
      },
      {
        "es": "Flujos de trabajo",
        "en": "Workflows"
      }
    ]
  },
  {
    "id": "ml-model-qa",
    "practice": "ai",
    "order": 5,
    "phase": {
      "es": "Pruebas de IA",
      "en": "AI Testing"
    },
    "title": {
      "es": "QA de modelos de ML",
      "en": "ML Model QA"
    },
    "description": {
      "es": "Evaluación comparativa de precisión, robustez y equidad de modelos de machine learning con datasets etiquetados.",
      "en": "Accuracy, robustness and fairness benchmarking of machine learning models against labeled datasets."
    },
    "deliverables": [
      {
        "es": "Informe de evaluación",
        "en": "Evaluation report"
      },
      {
        "es": "Suite de benchmarks",
        "en": "Benchmark suite"
      },
      {
        "es": "Análisis de fallas",
        "en": "Failure analysis"
      }
    ],
    "tags": [
      {
        "es": "ML",
        "en": "ML"
      },
      {
        "es": "Benchmarks",
        "en": "Benchmarks"
      },
      {
        "es": "Equidad",
        "en": "Fairness"
      }
    ]
  },
  {
    "id": "llm-evaluation",
    "practice": "ai",
    "order": 6,
    "phase": {
      "es": "Pruebas de IA",
      "en": "AI Testing"
    },
    "title": {
      "es": "Harnesses de evaluación de LLM",
      "en": "LLM Evaluation Harnesses"
    },
    "description": {
      "es": "Datasets de referencia y evaluaciones automáticas que detectan regresiones cada vez que cambian los prompts o los modelos.",
      "en": "Golden datasets and automated evals that catch regressions every time prompts or models change."
    },
    "deliverables": [
      {
        "es": "Dataset de referencia",
        "en": "Golden dataset"
      },
      {
        "es": "Harness de evaluación",
        "en": "Eval harness"
      },
      {
        "es": "Controles de regresión",
        "en": "Regression gates"
      }
    ],
    "tags": [
      {
        "es": "Evals",
        "en": "Evals"
      },
      {
        "es": "Regresión",
        "en": "Regression"
      },
      {
        "es": "LLM",
        "en": "LLM"
      }
    ]
  },
  {
    "id": "prompt-testing",
    "practice": "ai",
    "order": 7,
    "phase": {
      "es": "Pruebas de IA",
      "en": "AI Testing"
    },
    "title": {
      "es": "Pruebas y versionado de prompts",
      "en": "Prompt Testing & Versioning"
    },
    "description": {
      "es": "Versionado sistemático de prompts, comparaciones A/B y verificaciones de seguridad entre modelos y versiones.",
      "en": "Systematic prompt versioning, A/B comparisons and safety checks across models and releases."
    },
    "deliverables": [
      {
        "es": "Biblioteca de prompts",
        "en": "Prompt library"
      },
      {
        "es": "Resultados A/B",
        "en": "A/B results"
      },
      {
        "es": "Lista de verificación de seguridad",
        "en": "Safety checklist"
      }
    ],
    "tags": [
      {
        "es": "Prompts",
        "en": "Prompts"
      },
      {
        "es": "A/B",
        "en": "A/B"
      },
      {
        "es": "Seguridad",
        "en": "Safety"
      }
    ]
  },
  {
    "id": "ai-red-teaming",
    "practice": "ai",
    "order": 8,
    "phase": {
      "es": "Pruebas de IA",
      "en": "AI Testing"
    },
    "title": {
      "es": "Red teaming de IA",
      "en": "AI Red Teaming"
    },
    "description": {
      "es": "Pruebas adversas (jailbreaks, inyecciones y escenarios de uso indebido) con mitigaciones para cada hallazgo.",
      "en": "Adversarial testing — jailbreaks, injections and misuse scenarios — with mitigations for each finding."
    },
    "deliverables": [
      {
        "es": "Catálogo de ataques",
        "en": "Attack catalog"
      },
      {
        "es": "Hallazgos con gravedad",
        "en": "Findings with severity"
      },
      {
        "es": "Plan de mitigación",
        "en": "Mitigation plan"
      }
    ],
    "tags": [
      {
        "es": "Red team",
        "en": "Red team"
      },
      {
        "es": "Seguridad",
        "en": "Security"
      },
      {
        "es": "Guardrails",
        "en": "Guardrails"
      }
    ]
  },
  {
    "id": "ai-performance",
    "practice": "ai",
    "order": 9,
    "phase": {
      "es": "Pruebas de IA",
      "en": "AI Testing"
    },
    "title": {
      "es": "Rendimiento de IA y ajuste de costos",
      "en": "AI Performance & Cost Tuning"
    },
    "description": {
      "es": "Reducción de latencia y control del presupuesto de tokens mediante almacenamiento en caché, enrutamiento y modelos del tamaño adecuado.",
      "en": "Latency reduction and token-budget control through caching, routing and right-sized models."
    },
    "deliverables": [
      {
        "es": "Línea base de latencia",
        "en": "Latency baseline"
      },
      {
        "es": "Informe de costo por tarea",
        "en": "Cost-per-task report"
      },
      {
        "es": "Acciones de ajuste",
        "en": "Tuning actions"
      }
    ],
    "tags": [
      {
        "es": "Latencia",
        "en": "Latency"
      },
      {
        "es": "Costo",
        "en": "Cost"
      },
      {
        "es": "Optimización",
        "en": "Optimization"
      }
    ]
  },
  {
    "id": "ai-governance",
    "practice": "ai",
    "order": 10,
    "phase": {
      "es": "Gobernanza",
      "en": "Governance"
    },
    "title": {
      "es": "Gobernanza y monitoreo de IA",
      "en": "AI Governance & Monitoring"
    },
    "description": {
      "es": "Listas de verificación de IA responsable, revisiones de privacidad de datos y monitoreo de producción para detectar desviaciones e incidentes.",
      "en": "Responsible-AI checklists, data-privacy reviews and production monitoring for drift and incidents."
    },
    "deliverables": [
      {
        "es": "Lista de verificación de gobernanza",
        "en": "Governance checklist"
      },
      {
        "es": "Revisión de privacidad",
        "en": "Privacy review"
      },
      {
        "es": "Configuración de monitoreo",
        "en": "Monitoring setup"
      }
    ],
    "tags": [
      {
        "es": "Gobernanza",
        "en": "Governance"
      },
      {
        "es": "Privacidad",
        "en": "Privacy"
      },
      {
        "es": "Monitoreo",
        "en": "Monitoring"
      }
    ]
  },
  {
    "id": "discovery-scoping",
    "practice": "web",
    "order": 1,
    "phase": {
      "es": "Descubrimiento",
      "en": "Discovery"
    },
    "title": {
      "es": "Descubrimiento y alcance",
      "en": "Discovery & Scoping"
    },
    "description": {
      "es": "Las audiencias, los recorridos, las integraciones y los riesgos se asignan en un plan con alcance con hitos y estimaciones.",
      "en": "Audiences, journeys, integrations and risks are mapped into a scoped plan with milestones and estimates."
    },
    "deliverables": [
      {
        "es": "Hoja de ruta acotada",
        "en": "Scoped roadmap"
      },
      {
        "es": "Mapa del sitio y recorridos",
        "en": "Sitemap & journeys"
      },
      {
        "es": "Estimaciones de hitos",
        "en": "Milestone estimates"
      }
    ],
    "tags": [
      {
        "es": "Descubrimiento",
        "en": "Discovery"
      },
      {
        "es": "Hoja de ruta",
        "en": "Roadmap"
      }
    ]
  },
  {
    "id": "ux-ui-design",
    "practice": "web",
    "order": 2,
    "phase": {
      "es": "Diseño",
      "en": "Design"
    },
    "title": {
      "es": "Diseño UX y UI",
      "en": "UX & UI Design"
    },
    "description": {
      "es": "Interfaces responsivas diseñadas en torno a la conversión y la usabilidad, validadas con prototipos antes del desarrollo.",
      "en": "Responsive interfaces designed around conversion and usability, validated with prototypes before development."
    },
    "deliverables": [
      {
        "es": "Diseños responsivos",
        "en": "Responsive layouts"
      },
      {
        "es": "Prototipo navegable",
        "en": "Clickable prototype"
      },
      {
        "es": "Sistema de diseño",
        "en": "Design system"
      }
    ],
    "tags": [
      {
        "es": "UX",
        "en": "UX"
      },
      {
        "es": "UI",
        "en": "UI"
      },
      {
        "es": "Responsivo",
        "en": "Responsive"
      }
    ]
  },
  {
    "id": "frontend-development",
    "practice": "web",
    "order": 3,
    "phase": {
      "es": "Desarrollo",
      "en": "Development"
    },
    "title": {
      "es": "Desarrollo frontend",
      "en": "Frontend Development"
    },
    "description": {
      "es": "Interfaces rápidas y accesibles con arquitectura de componentes, gestión de estado y presupuestos de rendimiento.",
      "en": "Fast, accessible interfaces with component architecture, state management and performance budgets."
    },
    "deliverables": [
      {
        "es": "Frontend en producción",
        "en": "Production frontend"
      },
      {
        "es": "Revisión de accesibilidad",
        "en": "Accessibility pass"
      },
      {
        "es": "Reporte de presupuesto de rendimiento",
        "en": "Performance budget report"
      }
    ],
    "tags": [
      {
        "es": "Frontend",
        "en": "Frontend"
      },
      {
        "es": "Accesibilidad",
        "en": "Accessibility"
      }
    ]
  },
  {
    "id": "backend-api-development",
    "practice": "web",
    "order": 4,
    "phase": {
      "es": "Desarrollo",
      "en": "Development"
    },
    "title": {
      "es": "Desarrollo de backend y API",
      "en": "Backend & API Development"
    },
    "description": {
      "es": "Servicios, autenticación, modelos de datos e integraciones construidos con pruebas de contrato desde el principio.",
      "en": "Services, authentication, data models and integrations built with contract tests from the start."
    },
    "deliverables": [
      {
        "es": "API y servicios",
        "en": "APIs & services"
      },
      {
        "es": "Flujos de autenticación",
        "en": "Auth flows"
      },
      {
        "es": "Documentación API",
        "en": "API documentation"
      }
    ],
    "tags": [
      {
        "es": "Backend",
        "en": "Backend"
      },
      {
        "es": "APIs",
        "en": "APIs"
      }
    ]
  },
  {
    "id": "cms-ecommerce",
    "practice": "web",
    "order": 5,
    "phase": {
      "es": "Desarrollo",
      "en": "Development"
    },
    "title": {
      "es": "Contenido y comercio",
      "en": "Content & Commerce"
    },
    "description": {
      "es": "Gestión de contenido, catálogos y flujos de pago que su equipo puede operar sin desarrolladores.",
      "en": "Content management, catalogs and checkout flows your team can operate without developers."
    },
    "deliverables": [
      {
        "es": "Configuración del CMS",
        "en": "CMS setup"
      },
      {
        "es": "Catálogo y pago",
        "en": "Catalog & checkout"
      },
      {
        "es": "Formación de editores",
        "en": "Editor training"
      }
    ],
    "tags": [
      {
        "es": "CMS",
        "en": "CMS"
      },
      {
        "es": "Comercio electrónico",
        "en": "E-commerce"
      }
    ]
  },
  {
    "id": "qa-e2e",
    "practice": "web",
    "order": 6,
    "phase": {
      "es": "Calidad",
      "en": "Quality"
    },
    "title": {
      "es": "QA end-to-end",
      "en": "E2E Quality Assurance"
    },
    "description": {
      "es": "Suites automatizadas de extremo a extremo que cubren recorridos críticos, además de pruebas exploratorias para casos extremos.",
      "en": "Automated end-to-end suites covering critical journeys, plus exploratory testing for edge cases."
    },
    "deliverables": [
      {
        "es": "Suites E2E",
        "en": "E2E suites"
      },
      {
        "es": "Informes exploratorios",
        "en": "Exploratory reports"
      },
      {
        "es": "Aprobación de lanzamiento",
        "en": "Release sign-off"
      }
    ],
    "tags": [
      {
        "es": "E2E",
        "en": "E2E"
      },
      {
        "es": "Playwright",
        "en": "Playwright"
      },
      {
        "es": "QA",
        "en": "QA"
      }
    ]
  },
  {
    "id": "performance-hardening",
    "practice": "web",
    "order": 7,
    "phase": {
      "es": "Calidad",
      "en": "Quality"
    },
    "title": {
      "es": "Optimización de rendimiento",
      "en": "Performance Hardening"
    },
    "description": {
      "es": "Líneas base de carga, ajuste de Core Web Vitals y análisis de cuellos de botella antes de que llegue el tráfico.",
      "en": "Load baselines, Core Web Vitals tuning and bottleneck analysis before traffic arrives."
    },
    "deliverables": [
      {
        "es": "Línea base de carga",
        "en": "Load baseline"
      },
      {
        "es": "Reporte de Web Vitals",
        "en": "Vitals report"
      },
      {
        "es": "Acciones de ajuste",
        "en": "Tuning actions"
      }
    ],
    "tags": [
      {
        "es": "Rendimiento",
        "en": "Performance"
      },
      {
        "es": "Carga",
        "en": "Load"
      }
    ]
  },
  {
    "id": "devops-cicd",
    "practice": "web",
    "order": 8,
    "phase": {
      "es": "Lanzamiento",
      "en": "Release"
    },
    "title": {
      "es": "DevOps y CI/CD",
      "en": "DevOps & CI/CD"
    },
    "description": {
      "es": "Pipelines con pruebas, cobertura, lint y controles de seguridad en cada pull request, además de entornos de vista previa.",
      "en": "Pipelines with tests, coverage, lint and security gates on every pull request, plus preview environments."
    },
    "deliverables": [
      {
        "es": "Pipelines de CI",
        "en": "CI pipelines"
      },
      {
        "es": "Entornos de vista previa",
        "en": "Preview environments"
      },
      {
        "es": "Controles de calidad",
        "en": "Quality gates"
      }
    ],
    "tags": [
      {
        "es": "CI/CD",
        "en": "CI/CD"
      },
      {
        "es": "DevOps",
        "en": "DevOps"
      }
    ]
  },
  {
    "id": "launch-migration",
    "practice": "web",
    "order": 9,
    "phase": {
      "es": "Lanzamiento",
      "en": "Release"
    },
    "title": {
      "es": "Lanzamiento y migración",
      "en": "Launch & Migration"
    },
    "description": {
      "es": "Transferencia de DNS, migración de datos, planes de reversión y listas de verificación de lanzamiento ejecutadas con monitoreo activado.",
      "en": "DNS cutover, data migration, rollback plans and launch checklists executed with monitoring on."
    },
    "deliverables": [
      {
        "es": "Lista de verificación de lanzamiento",
        "en": "Launch checklist"
      },
      {
        "es": "Manual de migración",
        "en": "Migration runbook"
      },
      {
        "es": "Plan de rollback",
        "en": "Rollback plan"
      }
    ],
    "tags": [
      {
        "es": "Lanzamiento",
        "en": "Launch"
      },
      {
        "es": "Migración",
        "en": "Migration"
      }
    ]
  },
  {
    "id": "maintenance-sla",
    "practice": "web",
    "order": 10,
    "phase": {
      "es": "Mantenimiento",
      "en": "Care"
    },
    "title": {
      "es": "Mantenimiento y SLA",
      "en": "Maintenance & SLAs"
    },
    "description": {
      "es": "Correcciones priorizadas, actualizaciones de dependencias y monitoreo del tiempo de actividad con informes mensuales.",
      "en": "Prioritized fixes, dependency updates and uptime monitoring with monthly reports."
    },
    "deliverables": [
      {
        "es": "Cobertura SLA",
        "en": "SLA coverage"
      },
      {
        "es": "Actualización de dependencias",
        "en": "Dependency updates"
      },
      {
        "es": "Informe mensual",
        "en": "Monthly report"
      }
    ],
    "tags": [
      {
        "es": "Soporte",
        "en": "Support"
      },
      {
        "es": "SLA",
        "en": "SLA"
      }
    ]
  },
  {
    "id": "discovery-scoping",
    "practice": "mobile",
    "order": 1,
    "phase": {
      "es": "Descubrimiento",
      "en": "Discovery"
    },
    "title": {
      "es": "Descubrimiento y alcance",
      "en": "Discovery & Scoping"
    },
    "description": {
      "es": "Objetivos, usuarios, riesgos y restricciones se convierten en una hoja de ruta acotada, con hitos y estimaciones, antes de escribir una línea de código.",
      "en": "Goals, users, risks and constraints are mapped into a scoped roadmap with milestones and estimates before a line of code is written."
    },
    "deliverables": [
      {
        "es": "Hoja de ruta acotada",
        "en": "Scoped roadmap"
      },
      {
        "es": "Registro de riesgos",
        "en": "Risk register"
      },
      {
        "es": "Estimaciones de hitos",
        "en": "Milestone estimates"
      }
    ],
    "tags": [
      {
        "es": "Descubrimiento",
        "en": "Discovery"
      },
      {
        "es": "Hoja de ruta",
        "en": "Roadmap"
      },
      {
        "es": "Estimaciones",
        "en": "Estimates"
      }
    ]
  },
  {
    "id": "ux-ui-design",
    "practice": "mobile",
    "order": 2,
    "phase": {
      "es": "Diseño",
      "en": "Design"
    },
    "title": {
      "es": "Diseño UX y UI",
      "en": "UX & UI Design"
    },
    "description": {
      "es": "Flujos de usuarios, wireframes y diseño de interfaces validados con prototipos, siguiendo lineamientos de plataforma para iOS y Android.",
      "en": "User flows, wireframes and interface design validated with prototypes, following platform guidelines for iOS and Android."
    },
    "deliverables": [
      {
        "es": "Flujos de usuario",
        "en": "User flows"
      },
      {
        "es": "Prototipo navegable",
        "en": "Clickable prototype"
      },
      {
        "es": "Sistema de diseño",
        "en": "Design system"
      }
    ],
    "tags": [
      {
        "es": "UX",
        "en": "UX"
      },
      {
        "es": "UI",
        "en": "UI"
      },
      {
        "es": "Prototipo",
        "en": "Prototype"
      }
    ]
  },
  {
    "id": "ios-development",
    "practice": "mobile",
    "order": 3,
    "phase": {
      "es": "Desarrollo",
      "en": "Development"
    },
    "title": {
      "es": "Desarrollo iOS",
      "en": "iOS Development"
    },
    "description": {
      "es": "Apps nativas de iOS con herramientas actuales, versiones numeradas y verificaciones automáticas en cada cambio.",
      "en": "Native iOS applications built with current tooling, versioned releases and automated checks on every change."
    },
    "deliverables": [
      {
        "es": "Aplicación nativa de iOS",
        "en": "Native iOS app"
      },
      {
        "es": "Lanzamientos versionados",
        "en": "Versioned releases"
      },
      {
        "es": "Cobertura de pruebas unitarias",
        "en": "Unit test coverage"
      }
    ],
    "tags": [
      {
        "es": "iOS",
        "en": "iOS"
      },
      {
        "es": "Nativo",
        "en": "Native"
      }
    ]
  },
  {
    "id": "android-development",
    "practice": "mobile",
    "order": 4,
    "phase": {
      "es": "Desarrollo",
      "en": "Development"
    },
    "title": {
      "es": "Desarrollo Android",
      "en": "Android Development"
    },
    "description": {
      "es": "Apps nativas de Android para los dispositivos que tus usuarios realmente usan, con lanzamientos escalonados.",
      "en": "Native Android applications covering the device range your users actually carry, with staged rollouts."
    },
    "deliverables": [
      {
        "es": "Aplicación nativa de Android",
        "en": "Native Android app"
      },
      {
        "es": "Matriz de cobertura de dispositivos",
        "en": "Device coverage matrix"
      },
      {
        "es": "Lanzamientos escalonados",
        "en": "Staged rollouts"
      }
    ],
    "tags": [
      {
        "es": "Android",
        "en": "Android"
      },
      {
        "es": "Nativo",
        "en": "Native"
      }
    ]
  },
  {
    "id": "cross-platform",
    "practice": "mobile",
    "order": 5,
    "phase": {
      "es": "Desarrollo",
      "en": "Development"
    },
    "title": {
      "es": "Desarrollo multiplataforma",
      "en": "Cross-Platform Development"
    },
    "description": {
      "es": "Una sola base de código para ambas tiendas cuando el producto lo permite, con ajustes por plataforma donde importa.",
      "en": "A single codebase serving both stores when the product fits it, with platform-specific tuning where it matters."
    },
    "deliverables": [
      {
        "es": "Base de código compartida",
        "en": "Shared codebase"
      },
      {
        "es": "Adaptaciones de plataforma",
        "en": "Platform adaptations"
      },
      {
        "es": "Un solo ciclo de lanzamiento",
        "en": "Single release train"
      }
    ],
    "tags": [
      {
        "es": "Multiplataforma",
        "en": "Cross-platform"
      },
      {
        "es": "iOS",
        "en": "iOS"
      },
      {
        "es": "Android",
        "en": "Android"
      }
    ]
  },
  {
    "id": "backend-integration",
    "practice": "mobile",
    "order": 6,
    "phase": {
      "es": "Desarrollo",
      "en": "Development"
    },
    "title": {
      "es": "Integración de backend y API",
      "en": "Backend & API Integration"
    },
    "description": {
      "es": "Autenticación, sincronización de datos, notificaciones push y servicios de terceros integrados mediante APIs con pruebas de contrato.",
      "en": "Authentication, data sync, push notifications and third-party services integrated with contract-tested APIs."
    },
    "deliverables": [
      {
        "es": "Capa de integración de APIs",
        "en": "API integration layer"
      },
      {
        "es": "Configuración de autenticación y push",
        "en": "Auth & push setup"
      },
      {
        "es": "Pruebas de contrato",
        "en": "Contract tests"
      }
    ],
    "tags": [
      {
        "es": "APIs",
        "en": "APIs"
      },
      {
        "es": "Backend",
        "en": "Backend"
      },
      {
        "es": "Push",
        "en": "Push"
      }
    ]
  },
  {
    "id": "qa-device-farm",
    "practice": "mobile",
    "order": 7,
    "phase": {
      "es": "Calidad",
      "en": "Quality"
    },
    "title": {
      "es": "QA en dispositivos reales",
      "en": "QA on Real Devices"
    },
    "description": {
      "es": "Pruebas funcionales, de regresión y de usabilidad en una granja de dispositivos reales en todas las versiones del sistema operativo y tamaños de pantalla.",
      "en": "Functional, regression and usability testing on a real-device farm across OS versions and screen sizes."
    },
    "deliverables": [
      {
        "es": "Planes de prueba",
        "en": "Test plans"
      },
      {
        "es": "Reportes de defectos con evidencia",
        "en": "Defect reports with evidence"
      },
      {
        "es": "Aprobación de lanzamiento",
        "en": "Release sign-off"
      }
    ],
    "tags": [
      {
        "es": "QA",
        "en": "QA"
      },
      {
        "es": "Dispositivos",
        "en": "Devices"
      },
      {
        "es": "Regresión",
        "en": "Regression"
      }
    ]
  },
  {
    "id": "beta-distribution",
    "practice": "mobile",
    "order": 8,
    "phase": {
      "es": "Lanzamiento",
      "en": "Release"
    },
    "title": {
      "es": "Distribución Beta",
      "en": "Beta Distribution"
    },
    "description": {
      "es": "Betas cerradas con reportes de fallos y ciclos de retroalimentación antes del lanzamiento público.",
      "en": "Closed beta tracks with crash reporting and feedback loops before the public launch."
    },
    "deliverables": [
      {
        "es": "Canales beta",
        "en": "Beta tracks"
      },
      {
        "es": "Informes de fallos",
        "en": "Crash reports"
      },
      {
        "es": "Clasificación de comentarios",
        "en": "Feedback triage"
      }
    ],
    "tags": [
      {
        "es": "Beta",
        "en": "Beta"
      },
      {
        "es": "TestFlight",
        "en": "TestFlight"
      },
      {
        "es": "Pruebas en Google Play",
        "en": "Play testing"
      }
    ]
  },
  {
    "id": "store-publishing",
    "practice": "mobile",
    "order": 9,
    "phase": {
      "es": "Lanzamiento",
      "en": "Release"
    },
    "title": {
      "es": "Publicación en tiendas",
      "en": "Store Publishing"
    },
    "description": {
      "es": "Firma, listados, manejo de reseñas y notas de versión para App Store y Google Play.",
      "en": "Signing, listings, review handling and release notes for the App Store and Google Play."
    },
    "deliverables": [
      {
        "es": "Versiones firmadas",
        "en": "Signed releases"
      },
      {
        "es": "Fichas en las tiendas",
        "en": "Store listings"
      },
      {
        "es": "Respuestas a revisiones",
        "en": "Review responses"
      }
    ],
    "tags": [
      {
        "es": "App Store",
        "en": "App Store"
      },
      {
        "es": "Google Play",
        "en": "Google Play"
      }
    ]
  },
  {
    "id": "maintenance-monitoring",
    "practice": "mobile",
    "order": 10,
    "phase": {
      "es": "Mantenimiento",
      "en": "Care"
    },
    "title": {
      "es": "Mantenimiento y monitoreo",
      "en": "Maintenance & Monitoring"
    },
    "description": {
      "es": "Monitoreo de fallos, actualizaciones de compatibilidad del sistema operativo y correcciones prioritarias después del lanzamiento, con informes de estado mensuales.",
      "en": "Crash monitoring, OS compatibility updates and prioritized fixes after launch, with monthly health reports."
    },
    "deliverables": [
      {
        "es": "Monitoreo de fallos",
        "en": "Crash monitoring"
      },
      {
        "es": "Actualizaciones de compatibilidad",
        "en": "Compatibility updates"
      },
      {
        "es": "Informe de salud mensual",
        "en": "Monthly health report"
      }
    ],
    "tags": [
      {
        "es": "Monitoreo",
        "en": "Monitoring"
      },
      {
        "es": "Soporte",
        "en": "Support"
      }
    ]
  },
  {
    "id": "qa-foundations",
    "practice": "training",
    "order": 1,
    "phase": {
      "es": "Fundamentos",
      "en": "Foundations"
    },
    "title": {
      "es": "Fundamentos de QA",
      "en": "QA Foundations"
    },
    "description": {
      "es": "Fundamentos de pruebas manuales: diseño de pruebas, reporte de defectos y criterios de aceptación para nuevos testers.",
      "en": "Manual testing fundamentals: test design, defect reporting and acceptance criteria for new testers."
    },
    "deliverables": [
      {
        "es": "Material del curso",
        "en": "Course material"
      },
      {
        "es": "Laboratorios prácticos",
        "en": "Hands-on labs"
      },
      {
        "es": "Certificado de finalización",
        "en": "Completion certificate"
      }
    ],
    "tags": [
      {
        "es": "QA",
        "en": "QA"
      },
      {
        "es": "Manual",
        "en": "Manual"
      },
      {
        "es": "Principiantes",
        "en": "Beginners"
      }
    ]
  },
  {
    "id": "automation-bootcamp",
    "practice": "training",
    "order": 2,
    "phase": {
      "es": "Calidad",
      "en": "Quality"
    },
    "title": {
      "es": "Bootcamp de automatización de pruebas",
      "en": "Test Automation Bootcamp"
    },
    "description": {
      "es": "Capacitación intensiva en Playwright y Selenium: localizadores, objetos de página, ejecuciones paralelas e integración continua.",
      "en": "Intensive Playwright and Selenium training: locators, page objects, parallel runs and CI integration."
    },
    "deliverables": [
      {
        "es": "Marcos de trabajo",
        "en": "Working frameworks"
      },
      {
        "es": "Repositorio de laboratorios",
        "en": "Lab repository"
      },
      {
        "es": "Integración de CI",
        "en": "CI integration"
      }
    ],
    "tags": [
      {
        "es": "Automatización",
        "en": "Automation"
      },
      {
        "es": "Playwright",
        "en": "Playwright"
      },
      {
        "es": "Selenium",
        "en": "Selenium"
      }
    ]
  },
  {
    "id": "api-testing-course",
    "practice": "training",
    "order": 3,
    "phase": {
      "es": "Calidad",
      "en": "Quality"
    },
    "title": {
      "es": "Curso de pruebas API",
      "en": "API Testing Course"
    },
    "description": {
      "es": "Pruebas de contrato, integración y casos negativos para servicios REST y GraphQL con herramientas reales.",
      "en": "Contract, integration and negative testing for REST and GraphQL services with real tooling."
    },
    "deliverables": [
      {
        "es": "Suites de contrato",
        "en": "Contract suites"
      },
      {
        "es": "Colecciones de Postman",
        "en": "Postman collections"
      },
      {
        "es": "Plantillas de informes",
        "en": "Reporting templates"
      }
    ],
    "tags": [
      {
        "es": "API",
        "en": "API"
      },
      {
        "es": "Contrato",
        "en": "Contract"
      },
      {
        "es": "Postman",
        "en": "Postman"
      }
    ]
  },
  {
    "id": "performance-course",
    "practice": "training",
    "order": 4,
    "phase": {
      "es": "Calidad",
      "en": "Quality"
    },
    "title": {
      "es": "Curso de pruebas de rendimiento",
      "en": "Performance Testing Course"
    },
    "description": {
      "es": "Pruebas de carga, estrés y resistencia con k6 y JMeter: scripts, umbrales y análisis de resultados.",
      "en": "Load, stress and soak testing with k6 and JMeter: scripting, thresholds and result analysis."
    },
    "deliverables": [
      {
        "es": "Scripts de carga",
        "en": "Load scripts"
      },
      {
        "es": "Política de umbral",
        "en": "Threshold policy"
      },
      {
        "es": "Taller de análisis",
        "en": "Analysis workshop"
      }
    ],
    "tags": [
      {
        "es": "k6",
        "en": "k6"
      },
      {
        "es": "JMeter",
        "en": "JMeter"
      },
      {
        "es": "Carga",
        "en": "Load"
      }
    ]
  },
  {
    "id": "certification-prep",
    "practice": "training",
    "order": 5,
    "phase": {
      "es": "Calidad",
      "en": "Quality"
    },
    "title": {
      "es": "Preparación para la certificación",
      "en": "Certification Prep"
    },
    "description": {
      "es": "Preparación guiada para certificaciones de pruebas de la industria, con exámenes simulados y planes de estudio.",
      "en": "Guided preparation for industry testing certifications, with mock exams and study plans."
    },
    "deliverables": [
      {
        "es": "Plan de estudio",
        "en": "Study plan"
      },
      {
        "es": "Exámenes de práctica",
        "en": "Mock exams"
      },
      {
        "es": "Revisión de preparación para el examen",
        "en": "Exam readiness review"
      }
    ],
    "tags": [
      {
        "es": "Certificación",
        "en": "Certification"
      },
      {
        "es": "ISTQB",
        "en": "ISTQB"
      },
      {
        "es": "Carrera",
        "en": "Career"
      }
    ]
  },
  {
    "id": "mobile-dev-course",
    "practice": "training",
    "order": 6,
    "phase": {
      "es": "Desarrollo",
      "en": "Development"
    },
    "title": {
      "es": "Curso de desarrollo móvil",
      "en": "Mobile Development Course"
    },
    "description": {
      "es": "Fundamentos de iOS y Android a través de la práctica multiplataforma: navegación, estado, almacenamiento y lanzamientos.",
      "en": "iOS and Android fundamentals through cross-platform practice: navigation, state, storage and releases."
    },
    "deliverables": [
      {
        "es": "Aplicaciones de muestra",
        "en": "Sample apps"
      },
      {
        "es": "Repositorio de laboratorios",
        "en": "Lab repository"
      },
      {
        "es": "Tutorial de lanzamiento",
        "en": "Release walkthrough"
      }
    ],
    "tags": [
      {
        "es": "Móvil",
        "en": "Mobile"
      },
      {
        "es": "iOS",
        "en": "iOS"
      },
      {
        "es": "Android",
        "en": "Android"
      }
    ]
  },
  {
    "id": "web-dev-course",
    "practice": "training",
    "order": 7,
    "phase": {
      "es": "Desarrollo",
      "en": "Development"
    },
    "title": {
      "es": "Curso de desarrollo web",
      "en": "Web Development Course"
    },
    "description": {
      "es": "Desarrollo moderno de frontend y backend: componentes, API, conceptos básicos de autenticación y implementación.",
      "en": "Modern frontend and backend development: components, APIs, auth and deployment basics."
    },
    "deliverables": [
      {
        "es": "Proyectos de muestra",
        "en": "Sample projects"
      },
      {
        "es": "Laboratorios de API",
        "en": "API labs"
      },
      {
        "es": "Guía de implementación",
        "en": "Deployment guide"
      }
    ],
    "tags": [
      {
        "es": "Web",
        "en": "Web"
      },
      {
        "es": "Frontend",
        "en": "Frontend"
      },
      {
        "es": "Backend",
        "en": "Backend"
      }
    ]
  },
  {
    "id": "devops-course",
    "practice": "training",
    "order": 8,
    "phase": {
      "es": "Operaciones",
      "en": "Operations"
    },
    "title": {
      "es": "Fundamentos de DevOps",
      "en": "DevOps Essentials"
    },
    "description": {
      "es": "CI/CD, contenedores, fundamentos de la nube y controles de calidad para equipos que preparan sus primeros lanzamientos.",
      "en": "CI/CD, containers, cloud basics and quality gates for teams shipping for the first time."
    },
    "deliverables": [
      {
        "es": "Plantillas de pipelines",
        "en": "Pipeline templates"
      },
      {
        "es": "Laboratorios de contenedores",
        "en": "Container labs"
      },
      {
        "es": "Lista de verificación de calidad",
        "en": "Gate checklist"
      }
    ],
    "tags": [
      {
        "es": "DevOps",
        "en": "DevOps"
      },
      {
        "es": "CI/CD",
        "en": "CI/CD"
      },
      {
        "es": "Nube",
        "en": "Cloud"
      }
    ]
  },
  {
    "id": "sdet-mentoring",
    "practice": "training",
    "order": 9,
    "phase": {
      "es": "Desarrollo",
      "en": "Development"
    },
    "title": {
      "es": "Mentoría SDET",
      "en": "SDET Mentoring"
    },
    "description": {
      "es": "Mentoría individual o en grupos pequeños para ingenieros de pruebas que están asumiendo la automatización y la entrega.",
      "en": "One-on-one or small-group mentoring for test engineers growing into automation and delivery ownership."
    },
    "deliverables": [
      {
        "es": "Plan de mentoría",
        "en": "Mentoring plan"
      },
      {
        "es": "Revisiones de código",
        "en": "Code reviews"
      },
      {
        "es": "Hoja de ruta de crecimiento",
        "en": "Growth roadmap"
      }
    ],
    "tags": [
      {
        "es": "Mentoría",
        "en": "Mentoring"
      },
      {
        "es": "SDET",
        "en": "SDET"
      },
      {
        "es": "Carrera",
        "en": "Career"
      }
    ]
  },
  {
    "id": "quality-leadership",
    "practice": "training",
    "order": 10,
    "phase": {
      "es": "Liderazgo",
      "en": "Leadership"
    },
    "title": {
      "es": "Taller de liderazgo en calidad",
      "en": "Quality Leadership Workshop"
    },
    "description": {
      "es": "Estrategia de pruebas, métricas que importan y cultura de calidad para líderes y gerentes responsables del riesgo de entrega.",
      "en": "Test strategy, metrics that matter and quality culture for leads and managers owning delivery risk."
    },
    "deliverables": [
      {
        "es": "Lienzo estratégico",
        "en": "Strategy canvas"
      },
      {
        "es": "Manual de métricas",
        "en": "Metrics playbook"
      },
      {
        "es": "Plan de 90 días",
        "en": "90-day plan"
      }
    ],
    "tags": [
      {
        "es": "Liderazgo",
        "en": "Leadership"
      },
      {
        "es": "Estrategia",
        "en": "Strategy"
      },
      {
        "es": "Métricas",
        "en": "Metrics"
      }
    ]
  },
  {
    "id": "functional-and-uat-testing",
    "practice": "testing",
    "order": 1,
    "phase": {
      "es": "Pruebas manuales",
      "en": "Manual testing"
    },
    "title": {
      "es": "Pruebas funcionales y UAT",
      "en": "Functional & UAT Testing"
    },
    "description": {
      "es": "Pruebas manuales funcionales y de aceptación del usuario ejecutadas por ingenieros senior, con casos de prueba rastreables e informes de defectos.",
      "en": "Manual functional and user acceptance testing executed by senior engineers, with traceable test cases and defect reporting."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Funcional",
        "en": "Functional"
      },
      {
        "es": "UAT",
        "en": "UAT"
      },
      {
        "es": "Informes de defectos",
        "en": "Defect reports"
      }
    ]
  },
  {
    "id": "regression-test-cycles",
    "practice": "testing",
    "order": 2,
    "phase": {
      "es": "Pruebas manuales",
      "en": "Manual testing"
    },
    "title": {
      "es": "Ciclos de prueba de regresión",
      "en": "Regression Test Cycles"
    },
    "description": {
      "es": "Ciclos de regresión estructurados con análisis de impacto, selección de pruebas e informes de ejecución completos.",
      "en": "Structured regression cycles with impact analysis, test selection and full execution reporting."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Regresión",
        "en": "Regression"
      },
      {
        "es": "Planificación de pruebas",
        "en": "Test planning"
      }
    ]
  },
  {
    "id": "exploratory-testing-sprint",
    "practice": "testing",
    "order": 3,
    "phase": {
      "es": "Pruebas manuales",
      "en": "Manual testing"
    },
    "title": {
      "es": "Sprint de pruebas exploratorias",
      "en": "Exploratory Testing Sprint"
    },
    "description": {
      "es": "Sesiones exploratorias de una semana que detectan casos límite y problemas de usabilidad, entregadas como reportes de errores detallados.",
      "en": "Week-long exploratory sessions that surface edge cases and usability issues, delivered as rich bug reports."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Exploratorias",
        "en": "Exploratory"
      },
      {
        "es": "ad hoc",
        "en": "Ad-hoc"
      }
    ]
  },
  {
    "id": "accessibility-and-usability-audit",
    "practice": "testing",
    "order": 4,
    "phase": {
      "es": "Pruebas manuales",
      "en": "Manual testing"
    },
    "title": {
      "es": "Auditoría de accesibilidad y usabilidad",
      "en": "Accessibility & Usability Audit"
    },
    "description": {
      "es": "Auditorías de accesibilidad alineadas con las WCAG y validación de usabilidad en flujos clave, entregadas como hallazgos priorizados.",
      "en": "WCAG-aligned accessibility audits and usability validation across key flows, delivered as prioritized findings."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Accesibilidad",
        "en": "Accessibility"
      },
      {
        "es": "WCAG",
        "en": "WCAG"
      },
      {
        "es": "Usabilidad",
        "en": "Usability"
      }
    ]
  },
  {
    "id": "web-e2e-automation",
    "practice": "testing",
    "order": 5,
    "phase": {
      "es": "Automatización",
      "en": "Automation"
    },
    "title": {
      "es": "Automatización web E2E",
      "en": "Web E2E Automation"
    },
    "description": {
      "es": "Suites end-to-end con Playwright que cubren los recorridos de usuario que importan, resistentes a fallos intermitentes y con mantenimiento.",
      "en": "End-to-end suites with Playwright covering the user journeys that matter, flake-resistant and maintained."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Playwright",
        "en": "Playwright"
      },
      {
        "es": "E2E",
        "en": "E2E"
      },
      {
        "es": "Web",
        "en": "Web"
      }
    ]
  },
  {
    "id": "selenium-framework-setup",
    "practice": "testing",
    "order": 6,
    "phase": {
      "es": "Automatización",
      "en": "Automation"
    },
    "title": {
      "es": "Configuración de framework Selenium",
      "en": "Selenium Framework Setup"
    },
    "description": {
      "es": "Framework de Selenium listo para producción, con page objects, ejecución en paralelo y reportes en CI.",
      "en": "Production-grade Selenium framework with page objects, parallel execution and CI reporting."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Selenium",
        "en": "Selenium"
      },
      {
        "es": "Java",
        "en": "Java"
      },
      {
        "es": "Framework",
        "en": "Framework"
      }
    ]
  },
  {
    "id": "mobile-test-automation",
    "practice": "testing",
    "order": 7,
    "phase": {
      "es": "Automatización",
      "en": "Automation"
    },
    "title": {
      "es": "Automatización de pruebas móviles",
      "en": "Mobile Test Automation"
    },
    "description": {
      "es": "Suites Appium para iOS y Android con integración de granja de dispositivos y cobertura de dispositivos reales.",
      "en": "Appium suites for iOS and Android with device-farm integration and real-device coverage."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Appium",
        "en": "Appium"
      },
      {
        "es": "iOS",
        "en": "iOS"
      },
      {
        "es": "Android",
        "en": "Android"
      }
    ]
  },
  {
    "id": "visual-regression-testing",
    "practice": "testing",
    "order": 8,
    "phase": {
      "es": "Automatización",
      "en": "Automation"
    },
    "title": {
      "es": "Pruebas de regresión visual",
      "en": "Visual Regression Testing"
    },
    "description": {
      "es": "Monitoreo visual a nivel de píxel con líneas base de referencia y un flujo de revisión para mantener la consistencia de la interfaz.",
      "en": "Pixel-level visual monitoring with branded baselines and a review workflow for UI consistency."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Visual",
        "en": "Visual"
      },
      {
        "es": "UI",
        "en": "UI"
      },
      {
        "es": "Líneas base",
        "en": "Baselines"
      }
    ]
  },
  {
    "id": "rest-api-test-suite",
    "practice": "testing",
    "order": 9,
    "phase": {
      "es": "API",
      "en": "API"
    },
    "title": {
      "es": "Suite de pruebas de API REST",
      "en": "REST API Test Suite"
    },
    "description": {
      "es": "Suites de contrato e integración con REST Assured, incluidos flujos de autenticación, esquemas y casos negativos.",
      "en": "Contract and integration suites with REST Assured, including auth flows, schemas and negative cases."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "REST",
        "en": "REST"
      },
      {
        "es": "REST Assured",
        "en": "REST Assured"
      },
      {
        "es": "Postman",
        "en": "Postman"
      }
    ]
  },
  {
    "id": "graphql-contract-testing",
    "practice": "testing",
    "order": 10,
    "phase": {
      "es": "API",
      "en": "API"
    },
    "title": {
      "es": "Pruebas de contrato GraphQL",
      "en": "GraphQL Contract Testing"
    },
    "description": {
      "es": "Pruebas de contrato basadas en el esquema para servicios GraphQL, con snapshots de referencia y alertas de cambios en el esquema.",
      "en": "Schema-first contract testing for GraphQL services with snapshot baselines and schema-drift alerts."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "GraphQL",
        "en": "GraphQL"
      },
      {
        "es": "Contrato",
        "en": "Contract"
      },
      {
        "es": "Esquema",
        "en": "Schema"
      }
    ]
  },
  {
    "id": "backend-integration-suite",
    "practice": "testing",
    "order": 11,
    "phase": {
      "es": "API",
      "en": "API"
    },
    "title": {
      "es": "Suite de integración de backend",
      "en": "Backend Integration Suite"
    },
    "description": {
      "es": "Verificación end-to-end del backend en servicios, bases de datos y colas de mensajes.",
      "en": "End-to-end backend verification across services, databases and message queues."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Integración",
        "en": "Integration"
      },
      {
        "es": "Microservicios",
        "en": "Microservices"
      },
      {
        "es": "Colas",
        "en": "Queues"
      }
    ]
  },
  {
    "id": "load-and-stress-testing-k6",
    "practice": "testing",
    "order": 12,
    "phase": {
      "es": "Rendimiento",
      "en": "Performance"
    },
    "title": {
      "es": "Pruebas de carga y estrés (k6)",
      "en": "Load & Stress Testing (k6)"
    },
    "description": {
      "es": "Escenarios de carga, estrés y resistencia escritos en k6, con umbrales integrados en tu CI.",
      "en": "Scripted load, stress and soak scenarios with k6, plus thresholds wired into your CI."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "k6",
        "en": "k6"
      },
      {
        "es": "Carga",
        "en": "Load"
      },
      {
        "es": "Estrés",
        "en": "Stress"
      }
    ]
  },
  {
    "id": "jmeter-baseline-and-tuning",
    "practice": "testing",
    "order": 13,
    "phase": {
      "es": "Rendimiento",
      "en": "Performance"
    },
    "title": {
      "es": "Línea base y ajuste con JMeter",
      "en": "JMeter Baseline & Tuning"
    },
    "description": {
      "es": "Líneas de base de JMeter, análisis de cuellos de botella y recomendaciones de ajuste prácticas.",
      "en": "JMeter baselines, bottleneck analysis and actionable tuning recommendations."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "JMeter",
        "en": "JMeter"
      },
      {
        "es": "Perfilado",
        "en": "Profiling"
      },
      {
        "es": "Ajuste",
        "en": "Tuning"
      }
    ]
  },
  {
    "id": "mobile-performance-audit",
    "practice": "testing",
    "order": 14,
    "phase": {
      "es": "Rendimiento",
      "en": "Performance"
    },
    "title": {
      "es": "Auditoría de rendimiento móvil",
      "en": "Mobile Performance Audit"
    },
    "description": {
      "es": "Perfilado del arranque, el renderizado y el consumo de energía de la app en dispositivos representativos.",
      "en": "Profiling of app startup, render and energy consumption on representative devices."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Móvil",
        "en": "Mobile"
      },
      {
        "es": "Perfilado",
        "en": "Profiling"
      },
      {
        "es": "UX",
        "en": "UX"
      }
    ]
  },
  {
    "id": "ci-quality-gates-github-actions",
    "practice": "testing",
    "order": 15,
    "phase": {
      "es": "CI/CD",
      "en": "CI/CD"
    },
    "title": {
      "es": "Controles de calidad en CI (GitHub Actions)",
      "en": "CI Quality Gates (GitHub Actions)"
    },
    "description": {
      "es": "Controles de calidad en GitHub Actions: pruebas, cobertura, lint y seguridad en cada pull request.",
      "en": "Quality gates in GitHub Actions: tests, coverage, lint and security on every pull request."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "GitHub Actions",
        "en": "GitHub Actions"
      },
      {
        "es": "Controles",
        "en": "Gates"
      },
      {
        "es": "Cobertura",
        "en": "Coverage"
      }
    ]
  },
  {
    "id": "jenkins-pipeline-setup",
    "practice": "testing",
    "order": 16,
    "phase": {
      "es": "CI/CD",
      "en": "CI/CD"
    },
    "title": {
      "es": "Configuración de pipelines en Jenkins",
      "en": "Jenkins Pipeline Setup"
    },
    "description": {
      "es": "Pipelines declarativos de Jenkins con ejecución de pruebas por etapas, artefactos y reportes de fallos.",
      "en": "Declarative Jenkins pipelines with staged test execution, artifacts and failure reporting."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Jenkins",
        "en": "Jenkins"
      },
      {
        "es": "Pipelines",
        "en": "Pipelines"
      },
      {
        "es": "Etapas",
        "en": "Stages"
      }
    ]
  },
  {
    "id": "release-orchestration",
    "practice": "testing",
    "order": 17,
    "phase": {
      "es": "CI/CD",
      "en": "CI/CD"
    },
    "title": {
      "es": "Orquestación de lanzamiento",
      "en": "Release Orchestration"
    },
    "description": {
      "es": "Automatización completa de lanzamientos con entornos, aprobaciones y playbooks de rollback.",
      "en": "End-to-end release automation with environments, sign-offs and rollback playbooks."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Lanzamiento",
        "en": "Release"
      },
      {
        "es": "Despliegue",
        "en": "Deployment"
      },
      {
        "es": "Rollback",
        "en": "Rollback"
      }
    ]
  },
  {
    "id": "testing-maturity-audit",
    "practice": "testing",
    "order": 18,
    "phase": {
      "es": "Consultoría",
      "en": "Consulting"
    },
    "title": {
      "es": "Auditoría de madurez de pruebas",
      "en": "Testing Maturity Audit"
    },
    "description": {
      "es": "Una auditoría estructurada de tu práctica de pruebas, personas, herramientas y métricas, con una hoja de ruta realista.",
      "en": "A structured audit of your testing practice, people, tooling and metrics, with a realistic roadmap."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Auditoría",
        "en": "Audit"
      },
      {
        "es": "Estrategia",
        "en": "Strategy"
      },
      {
        "es": "Hoja de ruta",
        "en": "Roadmap"
      }
    ]
  },
  {
    "id": "embedded-sdet-team",
    "practice": "testing",
    "order": 19,
    "phase": {
      "es": "Consultoría",
      "en": "Consulting"
    },
    "title": {
      "es": "Equipo SDET integrado",
      "en": "Embedded SDET Team"
    },
    "description": {
      "es": "SDETs senior integrados en tu equipo para entregar, no solo para aconsejar.",
      "en": "Senior SDETs embedded in your squad for delivery, not just advice."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Integrado",
        "en": "Embedded"
      },
      {
        "es": "Entrega",
        "en": "Delivery"
      },
      {
        "es": "Coaching",
        "en": "Coaching"
      }
    ]
  },
  {
    "id": "training-and-enablement",
    "practice": "testing",
    "order": 20,
    "phase": {
      "es": "Consultoría",
      "en": "Consulting"
    },
    "title": {
      "es": "Capacitación y habilitación",
      "en": "Training & Enablement"
    },
    "description": {
      "es": "Talleres prácticos de automatización, rendimiento y cultura de calidad, diseñados sobre tu stack.",
      "en": "Hands-on workshops in automation, performance and quality culture, built around your stack."
    },
    "deliverables": [],
    "tags": [
      {
        "es": "Capacitación",
        "en": "Training"
      },
      {
        "es": "Talleres",
        "en": "Workshops"
      },
      {
        "es": "Habilitación",
        "en": "Enablement"
      }
    ]
  }
];
