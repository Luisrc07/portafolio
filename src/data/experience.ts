import type { LocalizedText } from '../i18n/translations';

export interface ExperienceLink {
  url: string;
  type: 'github' | 'web' | 'video';
  label: LocalizedText;
}

export interface ExperienceAchievement {
  title: LocalizedText;
  detail: LocalizedText;
}

export interface ExperienceItem {
  date: LocalizedText;
  role: LocalizedText;
  company: string;
  location: string;
  type: LocalizedText;
  summary: LocalizedText;
  impact: LocalizedText;
  achievements: ExperienceAchievement[];
  links?: ExperienceLink[];
  technologies: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    date: {
      es: 'Feb 2026 — Actualidad',
      en: 'Feb 2026 — Present',
    },
    role: {
      es: 'Full Stack Developer',
      en: 'Full Stack Developer',
    },
    company: 'Willian Meza & Asociados',
    location: 'Lara, Venezuela',
    type: {
      es: 'Corporativo · Producción',
      en: 'Corporate · Production',
    },
    summary: {
      es: 'Desarrollo de las plataformas digitales principales de una firma de corretaje de seguros: Data Seguro (sistema central que digitaliza y automatiza la gestión diaria de pólizas, clientes y siniestros) y WM Suite (ecosistema corporativo que unifica la web pública, el diseño de marca, el gestor de contenidos y las herramientas internas en la nube).',
      en: 'Development of the core digital platforms for an insurance brokerage firm: Data Seguro (the central system digitizing and automating daily policy, client, and claims management) and WM Suite (the corporate ecosystem unifying the public website, brand design, content manager, and internal cloud tools).',
    },
    impact: {
      es: 'Reemplazo de procesos manuales dispersos por flujos digitales auditables, reducción de tiempos de cotización y carga documental mediante IA, identidad visual unificada en todos los productos y publicaciones seguras en producción.',
      en: 'Replaced fragmented manual processes with auditable digital workflows, reduced quoting and document-entry time using AI, unified visual brand standards across all products, and delivered secure production releases.',
    },
    achievements: [
      {
        title: {
          es: 'Data Seguro — Centralización de toda la operación aseguradora',
          en: 'Data Seguro — Centralizing Full Insurance Operations',
        },
        detail: {
          es: 'Diseñé y construí módulos completos (FastAPI + PostgreSQL y Next.js 15 + TypeScript) que permiten al equipo gestionar en un solo lugar la cartera de clientes (con carga masiva desde Excel), pólizas, recibos, siniestros, comisiones, cotizaciones de vehículos/salud, seguimientos comerciales y el portal de consulta para clientes.',
          en: 'Designed and built end-to-end modules (FastAPI + PostgreSQL and Next.js 15 + TypeScript) enabling the team to manage client portfolios (with Excel bulk imports), policies, receipts, claims, commissions, auto/health quotes, sales follow-ups, and a client self-service portal in one place.',
        },
      },
      {
        title: {
          es: 'Automatización con Inteligencia Artificial y comunicación omnicanal',
          en: 'AI Automation & Omnichannel Client Communication',
        },
        detail: {
          es: 'Integré lectura automática de documentos de aseguradoras mediante IA para evitar transcripciones manuales, sincronización automática de la tasa BCV, atención al cliente conectada a WhatsApp (Chatwoot), envío transaccional y seguimiento de correos/rebotes con AWS SES para no perder renovaciones, y almacenamiento seguro de pólizas y archivos en buckets de AWS S3.',
          en: 'Integrated AI-powered reading of insurer documents to eliminate manual data entry, automatic BCV exchange rate sync, WhatsApp customer support via Chatwoot, transactional email delivery and bounce tracking with AWS SES to prevent missed renewals, and secure storage of policies and documents in AWS S3 buckets.',
        },
      },
      {
        title: {
          es: 'WM Suite — Unificación de productos y Sistema de Diseño Nexo',
          en: 'WM Suite — Product Unification & Nexo Design System',
        },
        detail: {
          es: 'Participé en la consolidación de todas las webs de la empresa en un entorno compartido (Nx) y en la creación de Nexo, un catálogo propio de componentes visuales documentado en Storybook que redujo la duplicación de trabajo y aseguró una imagen de marca coherente en willianmeza.com, el portal de publicidad y la wiki interna.',
          en: 'Helped consolidate all company web apps into a shared workspace (Nx) and build Nexo, a custom visual component library documented in Storybook that eliminated duplicated work and ensured brand consistency across willianmeza.com, the advertising portal, and the internal wiki.',
        },
      },
      {
        title: {
          es: 'Autonomía editorial, infraestructura AWS y seguridad corporativa',
          en: 'Editorial Autonomy, AWS Infrastructure & Corporate Security',
        },
        detail: {
          es: 'Implementé el gestor de contenidos corporativo (Payload CMS + PostgreSQL) para que el equipo administre piezas de publicidad regulada, genere actas e informes oficiales en PDF sin ayuda técnica y sincronice con Meta; operando servicios en la nube con AWS Lightsail, buckets S3 y AWS SES, además de herramientas internas en Cloudflare protegidas con acceso restringido (Zero Trust).',
          en: 'Implemented the corporate CMS (Payload CMS + PostgreSQL) so staff can manage regulated advertising assets, generate official PDF minutes/reports without developer help, and sync with Meta—operating cloud services on AWS Lightsail, S3 buckets, and AWS SES alongside internal Cloudflare tools protected by Zero Trust access.',
        },
      },
      {
        title: {
          es: 'Calidad, protección de datos y confiabilidad en producción',
          en: 'Quality, Data Protection & Production Reliability',
        },
        detail: {
          es: 'Implementación de controles de seguridad y permisos por rol para resguardar información financiera y personal, medición real de uso con PostHog y pruebas automatizadas (Vitest y Playwright) para prevenir fallos antes de cada actualización.',
          en: 'Implemented role-based security controls to safeguard financial and personal data, real-world usage tracking with PostHog, and automated test suites (Vitest and Playwright) to prevent regressions before every release.',
        },
      },
    ],
    links: [
      {
        url: 'https://willianmeza.com',
        type: 'web',
        label: { es: 'Sitio Web', en: 'Website' },
      },
    ],
    technologies: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Astro', 'Payload CMS', 'AWS S3', 'AWS Lightsail', 'AWS SES', 'Cloudflare', 'Docker'],
  },
  {
    date: {
      es: 'Oct 2026 — Actualidad',
      en: 'Oct 2026 — Present',
    },
    role: {
      es: 'Full Stack & Mobile Developer',
      en: 'Full Stack & Mobile Developer',
    },
    company: 'Cámara de Comercio del Estado Lara',
    location: 'Lara, Venezuela',
    type: {
      es: 'Corporativo · Plataforma Web & App Móvil',
      en: 'Corporate · Web Platform & Mobile App',
    },
    summary: {
      es: 'Desarrollo integral (servidor, panel administrativo web y aplicación móvil) del ecosistema digital que conecta a la Cámara de Comercio con sus empresas afiliadas y trabajadores: un canal directo para gestionar trámites, consultar el directorio comercial, aprovechar beneficios de afiliación, inscribirse en eventos y recibir atención al afiliado.',
      en: 'End-to-end development (backend, admin web panel, and mobile app) of the digital ecosystem connecting the Chamber of Commerce with member businesses and employees: a direct channel to submit requests, browse the business directory, access membership benefits, register for events, and receive member support.',
    },
    impact: {
      es: 'Afiliados atendidos directamente desde el teléfono sin trámites presenciales innecesarios, alertas instantáneas ante cada respuesta o cambio de estatus y mayor control operativo para el equipo administrativo.',
      en: 'Members served directly from their phones without unnecessary in-person visits, instant alerts on every response or status update, and streamlined operational control for administrative staff.',
    },
    achievements: [
      {
        title: {
          es: 'Aplicación Móvil del Afiliado (Android / iOS con React Native y Expo)',
          en: 'Member Mobile App (Android / iOS with React Native & Expo)',
        },
        detail: {
          es: 'Desarrollé funciones clave para el día a día del afiliado: envío y seguimiento de solicitudes desde el móvil, inscripción directa a eventos desde la sección de Novedades, edición y carga de foto de perfil y recuperación segura de contraseña sin salir de la app.',
          en: 'Built essential day-to-day member features: submitting and tracking requests from mobile, one-tap event registration from the News feed, profile photo editing/uploading, and secure in-app password recovery.',
        },
      },
      {
        title: {
          es: 'Notificaciones Push en tiempo real de extremo a extremo',
          en: 'End-to-End Real-Time Push Notifications',
        },
        detail: {
          es: 'Construí el sistema completo de alertas móviles (conectando NestJS con Firebase y Expo) para notificar al instante cuando una solicitud es respondida o cambia el estado de afiliación (suspensión o reactivación), asegurando la baja limpia de dispositivos al cerrar sesión para proteger la privacidad.',
          en: 'Built the full mobile alert pipeline (connecting NestJS with Firebase and Expo) to notify members instantly when a request is answered or membership status changes (suspension or reactivation), cleanly unregistering devices on logout to protect privacy.',
        },
      },
      {
        title: {
          es: 'Panel Administrativo Web y Verificación Pública de Afiliados',
          en: 'Admin Web Panel & Public Member Verification',
        },
        detail: {
          es: 'Desarrollé los servicios (NestJS + Prisma) y pantallas administrativas (Next.js) para gestionar el directorio de comercios, administrar beneficios exclusivos de afiliación, organizar la bandeja de atención con permisos por categoría y ofrecer verificación pública de empresas afiliadas.',
          en: 'Built the backend services (NestJS + Prisma) and admin dashboards (Next.js) to manage the commercial directory, administer member benefits, route support tickets with category-level permissions, and provide public verification of affiliated businesses.',
        },
      },
      {
        title: {
          es: 'Infraestructura en la nube (AWS), empaquetado móvil y estabilidad',
          en: 'Cloud Infrastructure (AWS), Mobile Releases & Stability',
        },
        detail: {
          es: 'Operación de la plataforma sobre AWS Lightsail, gestión segura de archivos e imágenes de afiliados en buckets de AWS S3 y envío confiable de correos transaccionales (recuperación de contraseña y avisos) con AWS SES; además de compilaciones Android en la nube (EAS), Firebase y pruebas automatizadas con Vitest.',
          en: 'Operated the platform on AWS Lightsail, managed secure member files and profile photos in AWS S3 buckets, and handled reliable transactional emails (password recovery and notices) via AWS SES—alongside cloud Android builds (EAS), Firebase, and automated Vitest test suites.',
        },
      },
    ],
    technologies: ['NestJS', 'Prisma', 'PostgreSQL', 'Next.js', 'React Native', 'Expo', 'AWS S3', 'AWS Lightsail', 'AWS SES', 'TypeScript'],
  },
  {
    date: {
      es: '2025',
      en: '2025',
    },
    role: {
      es: 'Full Stack Developer',
      en: 'Full Stack Developer',
    },
    company: 'Centro Cooperativo de Salud Cecosesola',
    location: 'Lara, Venezuela',
    type: {
      es: 'Corporativo · Pasantías / Producción',
      en: 'Corporate · Internship / Production',
    },
    summary: {
      es: 'Diseño y desarrollo completo de Stocky, un sistema corporativo de inventario multi-almacén creado para eliminar el descontrol logístico y automatizar el costeo en dos monedas entre distintos departamentos de salud, complementado con participación en la creación de la página web institucional.',
      en: 'End-to-end design and development of Stocky, a corporate multi-warehouse inventory system created to eliminate logistics blind spots and automate dual-currency costing across health departments, complemented by work on the institutional website.',
    },
    impact: {
      es: 'Visibilidad real del stock en todos los almacenes al instante, drástica reducción de errores en transferencias internas y trazabilidad financiera auditable en Bolívares y Dólares.',
      en: 'Instant visibility of real stock across all warehouses, major reduction in internal transfer errors, and auditable financial traceability in Bolívares and USD.',
    },
    achievements: [
      {
        title: {
          es: 'Stocky — Control de Inventario Multi-Almacén de principio a fin',
          en: 'Stocky — End-to-End Multi-Warehouse Inventory Control',
        },
        detail: {
          es: 'Construí desde cero el sistema completo (API en Django + PostgreSQL e interfaz web en Next.js + TypeScript) para controlar existencias exactas por cajas/empaques y unidades físicas entre múltiples depósitos y departamentos de salud.',
          en: 'Built the complete system from scratch (Django + PostgreSQL API and Next.js + TypeScript web interface) to track exact stock by packages and physical units across multiple warehouses and health departments.',
        },
      },
      {
        title: {
          es: 'Cero pérdida de historial y costeo automático en Bs/USD (Tasa BCV)',
          en: 'Zero Lost History & Automatic Bs/USD Costing (BCV Rate)',
        },
        detail: {
          es: 'Implementé registros de Entradas, Salidas y Transferencias con posibilidad de reversión auditable (corrigiendo errores sin borrar el historial contable), sincronización automática de la tasa BCV, cálculo instantáneo de costos en Bolívares/Dólares, valoración LIFO y alertas preventivas de stock mínimo.',
          en: 'Implemented Inbound, Outbound, and Transfer entries with auditable reversals (fixing mistakes without erasing accounting history), automatic BCV exchange rate sync, instant Bs/USD cost calculation, LIFO valuation, and proactive low-stock alerts.',
        },
      },
      {
        title: {
          es: 'Seguridad por departamentos, carga masiva desde Excel y web institucional',
          en: 'Department Security, Excel Bulk Import & Institutional Website',
        },
        detail: {
          es: 'Implementé permisos personalizados para que cada departamento solo opere su propio inventario, carga masiva de productos y movimientos desde Excel para acelerar la operación, exportación de reportes gerenciales y apoyo en la página web institucional (Angular + Tailwind CSS).',
          en: 'Implemented custom permissions isolating each department to its own inventory, Excel bulk imports for products and movements to speed up operations, management report exports, and contributions to the institutional website (Angular + Tailwind CSS).',
        },
      },
    ],
    links: [
      {
        url: 'https://demo-stocky.vercel.app/dashboard',
        type: 'web',
        label: { es: 'Ver Demo Stocky', en: 'View Stocky Demo' },
      },
    ],
    technologies: ['Django', 'Python', 'PostgreSQL', 'Next.js', 'TypeScript', 'Angular', 'Tailwind'],
  },
];

export interface StackGroup {
  label: LocalizedText;
  items: string[];
}

export const STACK_GROUPS: StackGroup[] = [
  {
    label: { es: 'Frontend & UI', en: 'Frontend & UI' },
    items: ['Next.js', 'React', 'TypeScript', 'Astro', 'Tailwind', 'Angular', 'Vue.js', 'JavaScript'],
  },
  {
    label: { es: 'Backend, Datos & Cloud', en: 'Backend, Data & Cloud' },
    items: ['FastAPI', 'Django', 'NestJS', 'Python', 'Laravel', 'PostgreSQL', 'MySQL', 'AWS S3', 'AWS Lightsail', 'AWS SES', 'Docker', 'Cloudflare'],
  },
  {
    label: { es: 'IA & Herramientas Agénticas', en: 'AI & Agentic Tools' },
    items: ['Claude Code', 'Claude', 'Antigravity', 'ChatGPT', 'Gemini'],
  },
];
