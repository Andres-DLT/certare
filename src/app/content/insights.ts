// Content of the Certare catalog in Spanish and English.
// Edit the text here; the site and the tests read it from this file.
import { Insight } from './types';

export const INSIGHTS: readonly Insight[] = [
  {
    "id": "ai-generated-code-qa-playbook",
    "order": 1,
    "title": {
      "es": "El código generado por IA necesita un nuevo playbook de QA",
      "en": "AI-generated code needs a new QA playbook"
    },
    "excerpt": {
      "es": "Más de la mitad del código nuevo está asistido por IA. El volumen ha aumentado, la capacidad de revisión no: la calidad tiene que pasar al proceso, no después.",
      "en": "More than half of new code is AI-assisted. Volume is up, review capacity is not — quality has to move into the pipeline, not after it."
    },
    "body": [
      {
        "es": "Estudios de la industria en 2026 ubican el código asistido por IA por encima de la mitad de todo el código nuevo, y los equipos de QA reportan que la demanda de pruebas crece más rápido que la plantilla. El cuello de botella ya no es escribir código, sino verificarlo.",
        "en": "Industry research in 2026 puts AI-assisted code above half of all new code, and QA teams report testing demand growing faster than headcount. The bottleneck is no longer writing code — it is verifying it."
      },
      {
        "es": "La respuesta práctica es un playbook pensado para código generado: selección de pruebas basada en riesgo, checklists de revisión adaptados a la IA y controles automáticos en cada cambio. Los revisores dejan de releer código repetitivo y se enfocan en la intención, los casos límite y la seguridad.",
        "en": "The practical answer is a playbook built for generated code: risk-based test selection, AI-aware review checklists, and automated gates that run on every change. Human reviewers stop re-reading boilerplate and focus on intent, edge cases and security."
      },
      {
        "es": "Fuentes: Sembi Software Quality Pulse Report 2026; Tricentis Quality Transformation Report 2026.",
        "en": "Sources: Sembi Software Quality Pulse Report 2026; Tricentis Quality Transformation Report 2026."
      }
    ],
    "tags": [
      {
        "es": "Pruebas de IA",
        "en": "AI testing"
      },
      {
        "es": "Ingeniería de calidad",
        "en": "Quality engineering"
      },
      {
        "es": "Shift-left",
        "en": "Shift-left"
      }
    ],
    "readingMinutes": 4,
    "related": [
      "ai/llm-evaluation",
      "ai/ai-opportunity-assessment"
    ]
  },
  {
    "id": "continuous-quality-over-gates",
    "order": 2,
    "title": {
      "es": "De los controles de prueba a la calidad continua",
      "en": "From testing gates to continuous quality"
    },
    "excerpt": {
      "es": "La velocidad de lanzamiento sigue aumentando. La calidad deja de ser un control final y se vuelve un ciclo: probar pronto, observar en producción y retroalimentar.",
      "en": "Release speed keeps rising. Quality stops being a final checkpoint and becomes a loop: test early, observe in production, feed back."
    },
    "body": [
      {
        "es": "Los equipos de alto rendimiento prueban dentro de los pipelines de entrega y no después, un modelo que la industria llama QAOps. Shift-left detecta defectos en diseño y código; shift-right valida con telemetría de producción.",
        "en": "High-performing teams run testing inside delivery pipelines instead of after them — a model the industry calls QAOps. Shift-left catches defects in design and code; shift-right validates with production telemetry."
      },
      {
        "es": "Las dos direcciones se alimentan entre sí: los incidentes de producción se vuelven casos de prueba para la siguiente versión y los controles del pipeline evitan que se repitan. La velocidad sube porque el retrabajo baja.",
        "en": "The two directions inform each other: production incidents become test cases for the next release, and pipeline gates prevent repeats. Velocity goes up because rework goes down."
      },
      {
        "es": "Fuentes: Perforce State of DevOps: AI in Testing 2026; Zuci Systems QE Trends 2026.",
        "en": "Sources: Perforce State of DevOps: AI in Testing 2026; Zuci Systems QE Trends 2026."
      }
    ],
    "tags": [
      {
        "es": "Pruebas continuas",
        "en": "Continuous testing"
      },
      {
        "es": "DevOps",
        "en": "DevOps"
      },
      {
        "es": "QAOps",
        "en": "QAOps"
      }
    ],
    "readingMinutes": 3,
    "related": [
      "web/devops-cicd",
      "web/qa-e2e"
    ]
  },
  {
    "id": "evaluating-ai-systems",
    "order": 3,
    "title": {
      "es": "Evaluar sistemas de IA: de pasa/falla a la confianza",
      "en": "Evaluating AI systems: from pass/fail to confidence"
    },
    "excerpt": {
      "es": "Las salidas no deterministas rompen las pruebas binarias. Los equipos las reemplazan con datasets de referencia, LLMs como jueces y monitoreo en producción.",
      "en": "Non-deterministic output breaks binary testing. Teams replace it with golden datasets, LLM judges and production monitoring."
    },
    "body": [
      {
        "es": "Un LLM puede responder distinto al mismo prompt dos veces. Las aserciones deterministas no pueden juzgar eso; los harnesses de evaluación sí: datasets curados, jueces basados en rúbricas y umbrales estadísticos por versión.",
        "en": "An LLM can answer the same prompt differently twice. Deterministic assertions cannot judge that — evaluation harnesses can: curated datasets, rubric-based judges and statistical thresholds per release."
      },
      {
        "es": "Los equipos maduros agregan evaluación en línea sobre trazas de producción, así las desviaciones y regresiones aparecen en horas y no en trimestres. Las evals offline controlan los lanzamientos; las evals en línea los protegen.",
        "en": "Mature setups add online evaluation on production traces, so drift and regressions surface in hours instead of quarters. Offline evals gate releases; online evals guard them."
      },
      {
        "es": "Fuentes: LangChain State of Agent Engineering 2026; Databricks Big Book of AgentOps 2026.",
        "en": "Sources: LangChain State of Agent Engineering 2026; Databricks Big Book of AgentOps 2026."
      }
    ],
    "tags": [
      {
        "es": "Evaluaciones de LLM",
        "en": "LLM evals"
      },
      {
        "es": "LLMOps",
        "en": "LLMOps"
      },
      {
        "es": "Observabilidad de la IA",
        "en": "AI observability"
      }
    ],
    "readingMinutes": 4,
    "related": [
      "ai/llm-evaluation",
      "ai/ai-governance"
    ]
  }
];
