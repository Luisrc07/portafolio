import type { LocalizedText } from '../i18n/translations';

export interface AIPillar {
  index: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface AITool {
  name: string;
  iconKey: string;
  category: LocalizedText;
  role: LocalizedText;
  capabilities: LocalizedText[];
}

export interface AICertificate {
  id: string;
  title: string;
  issuer: string;
  date: LocalizedText;
  focus: LocalizedText;
  verifyUrl: string;
}

export const AI_PILLARS: AIPillar[] = [
  {
    index: '01',
    title: {
      es: 'Skills & Ingeniería de Contexto',
      en: 'Skills & Context Engineering',
    },
    description: {
      es: 'Diseño y aplicación de skills reutilizables, reglas de arquitectura y prompts estructurados para mantener consistencia, calidad y estándares del proyecto en cada iteración.',
      en: 'Designing and applying reusable skills, architectural rules, and structured prompts to preserve consistency, code quality, and project standards across every iteration.',
    },
  },
  {
    index: '02',
    title: {
      es: 'Desarrollo Agéntico de Extremo a Extremo',
      en: 'End-to-End Agentic Development',
    },
    description: {
      es: 'Orquestación de agentes de código para planificación técnica, refactorización multi-archivo, generación de pruebas automatizadas y depuración rápida sin perder el control del código.',
      en: 'Orchestrating coding agents for technical planning, multi-file refactoring, automated test generation, and fast debugging while maintaining full architectural ownership.',
    },
  },
  {
    index: '03',
    title: {
      es: 'IA Aplicada a Producto Real',
      en: 'Applied AI in Production',
    },
    description: {
      es: 'Integración de capacidades de IA directamente en plataformas empresariales, como la extracción inteligente de datos en documentos de aseguradoras dentro de Data Seguro.',
      en: 'Integrating AI capabilities directly into enterprise platforms, such as intelligent data extraction from insurance documents inside Data Seguro.',
    },
  },
];

export const AI_TOOLS: AITool[] = [
  {
    name: 'Claude & Claude Code',
    iconKey: 'Claude Code',
    category: {
      es: 'Agente en terminal · Arquitectura',
      en: 'Terminal Agent · Architecture',
    },
    role: {
      es: 'Razonamiento técnico profundo, edición multi-archivo en terminal, automatización con skills personalizados y flujos guiados por contexto.',
      en: 'Deep technical reasoning, multi-file terminal editing, custom skill automation, and context-driven engineering workflows.',
    },
    capabilities: [
      { es: 'Custom Skills', en: 'Custom Skills' },
      { es: 'Refactorización', en: 'Refactoring' },
      { es: 'Code Review', en: 'Code Review' },
    ],
  },
  {
    name: 'Antigravity',
    iconKey: 'Antigravity',
    category: {
      es: 'IDE Agéntico · Orquestación',
      en: 'Agentic IDE · Orchestration',
    },
    role: {
      es: 'Planificación estructurada por artefactos, ejecución autónoma de tareas complejas, uso de skills y verificación visual directamente en el navegador.',
      en: 'Artifact-driven planning, autonomous execution of complex tasks, skill-based workflows, and direct browser verification.',
    },
    capabilities: [
      { es: 'Subagentes', en: 'Subagents' },
      { es: 'Skills & Reglas', en: 'Skills & Rules' },
      { es: 'Verificación UI', en: 'UI Verification' },
    ],
  },
  {
    name: 'ChatGPT',
    iconKey: 'ChatGPT',
    category: {
      es: 'Investigación · Prototipado',
      en: 'Research · Prototyping',
    },
    role: {
      es: 'Exploración de alternativas técnicas, contraste de decisiones de arquitectura, análisis de documentación y redacción técnica clara.',
      en: 'Exploring technical trade-offs, contrasting architectural decisions, documentation analysis, and clear technical writing.',
    },
    capabilities: [
      { es: 'Ideación', en: 'Ideation' },
      { es: 'Documentación', en: 'Documentation' },
      { es: 'Debugging', en: 'Debugging' },
    ],
  },
  {
    name: 'Gemini',
    iconKey: 'Gemini',
    category: {
      es: 'Multimodal · Contexto Largo',
      en: 'Multimodal · Long Context',
    },
    role: {
      es: 'Análisis de bases de código extensas, revisión multimodal de interfaces y apoyo en diseño de integraciones y flujos de trabajo.',
      en: 'Analyzing large codebases, multimodal UI inspection, and supporting integration and workflow design.',
    },
    capabilities: [
      { es: 'Contexto largo', en: 'Long Context' },
      { es: 'Análisis UI', en: 'UI Analysis' },
      { es: 'Síntesis técnica', en: 'Technical Synthesis' },
    ],
  },
];

export const AI_CERTIFICATES: AICertificate[] = [
  {
    id: 'omaz3fisza4d',
    title: 'Claude Code in Action',
    issuer: 'Anthropic Education',
    date: {
      es: '27 Ago 2026',
      en: 'Aug 27, 2026',
    },
    focus: {
      es: 'Aplicación práctica de Claude Code en flujos reales de ingeniería, herramientas, contexto y automatización.',
      en: 'Hands-on application of Claude Code in real engineering workflows, tool use, context management, and automation.',
    },
    verifyUrl: 'https://verify.skilljar.com/c/omaz3fisza4d',
  },
  {
    id: 'qsnb27f5m3x5',
    title: 'Claude Code 101',
    issuer: 'Anthropic Education',
    date: {
      es: '27 Ago 2026',
      en: 'Aug 27, 2026',
    },
    focus: {
      es: 'Fundamentos del desarrollo agéntico en terminal con Claude Code, gestión de sesiones y mejores prácticas.',
      en: 'Foundations of agentic terminal development with Claude Code, session management, and best practices.',
    },
    verifyUrl: 'https://verify.skilljar.com/c/qsnb27f5m3x5',
  },
  {
    id: 'uewfj3mns23j',
    title: 'Claude 101',
    issuer: 'Anthropic Education',
    date: {
      es: '27 Ago 2026',
      en: 'Aug 27, 2026',
    },
    focus: {
      es: 'Principios de prompting efectivo, capacidades del modelo y uso estructurado de Claude en flujos profesionales.',
      en: 'Principles of effective prompting, model capabilities, and structured use of Claude in professional workflows.',
    },
    verifyUrl: 'https://verify.skilljar.com/c/uewfj3mns23j',
  },
];
