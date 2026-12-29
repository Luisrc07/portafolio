export interface ExperienceLink {
  url: string;
  type: 'github' | 'web' | 'video';
  label: string;
}

export interface ExperienceAchievement {
  title: string;
  detail: string;
}

export interface ExperienceItem {
  date: string;
  role: string;
  company: string;
  location: string;
  type: string;
  summary: string;
  impact: string;
  achievements: ExperienceAchievement[];
  links?: ExperienceLink[];
  technologies: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    date: 'Feb 2026 — Actualidad',
    role: 'Full Stack Developer',
    company: 'Willian Meza & Asociados',
    location: 'Lara, Venezuela',
    type: 'Corporativo · Producción',
    summary:
      'Desarrollo de las plataformas digitales clave de una firma de corretaje de seguros: por un lado, Data Seguro (sistema core que digitaliza y automatiza la operación aseguradora diaria) y, por otro, WM Suite (monorepo corporativo que unifica la presencia web, el sistema de diseño propio, el CMS y las herramientas internas en la nube).',
    impact:
      'Eliminación de procesos manuales dispersos, estandarización visual en todos los productos de la marca y despliegues seguros y automatizados en producción.',
    achievements: [
      {
        title: 'Data Seguro — Plataforma Core InsurTech (Polirepo)',
        detail:
          'Diseñé y desarrollé módulos sobre FastAPI + PostgreSQL (ds-api) y Next.js 15 + TypeScript + MUI (ds-web-app) para centralizar el ciclo completo del corretaje: cartera de clientes con carga masiva en Excel, pólizas, recibos, siniestros, comisiones, cotizaciones de vehículos/salud, seguimientos y portal de clientes.',
      },
      {
        title: 'Automatización, IA e Integraciones Empresariales',
        detail:
          'Integré extracción inteligente de datos en documentos de aseguradoras mediante IA, actualización de tasa BCV, mensajería omnicanal con Chatwoot / WhatsApp, seguimiento de correos/rebotes y gestión documental segura en AWS S3 con presigned URLs.',
      },
      {
        title: 'WM Suite — Monorepo Nx y Sistema de Diseño Nexo',
        detail:
          'Participé en la arquitectura del monorepo (Nx + pnpm) creando paquetes compartidos y el sistema de diseño propio Nexo documentado en Storybook, asegurando consistencia visual y reutilización real entre el sitio web institucional (willianmeza.com en Astro), el portal de publicidad y la wiki interna.',
      },
      {
        title: 'CMS Corporativo e Infraestructura Edge (Cloudflare)',
        detail:
          'Implementé el CMS con Payload CMS 3 + Next.js 16 + PostgreSQL para administrar publicidad divulgada, generar actas e informes oficiales en PDF y sincronizar con Meta, además de herramientas serverless en Cloudflare Workers + R2 protegidas con Cloudflare Zero Trust Access y CI/CD en GitHub Actions.',
      },
      {
        title: 'Calidad, Seguridad y Observabilidad',
        detail:
          'Aplicación de autenticación JWT + NextAuth, protección CSRF, RBAC, analítica de producto con PostHog y cobertura de pruebas automatizadas con Vitest y Playwright E2E.',
      },
    ],
    links: [
      { url: 'https://willianmeza.com', type: 'web', label: 'Sitio Web' },
    ],
    technologies: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Astro', 'Payload CMS', 'Nx', 'Cloudflare', 'Docker'],
  },
  {
    date: 'Oct 2026 — Actualidad',
    role: 'Full Stack & Mobile Developer',
    company: 'Cámara de Comercio del Estado Lara',
    location: 'Lara, Venezuela',
    type: 'Corporativo · Monorepo Web & Mobile',
    summary:
      'Desarrollo integral (Backend, Web y App Móvil) del ecosistema digital institucional que conecta a la Cámara de Comercio con sus empresas afiliadas y trabajadores: un monorepo que centraliza trámites, directorio comercial, beneficios de afiliación, eventos y atención al afiliado (SAC).',
    impact:
      'Digitalización de la comunicación y trámites de los afiliados desde el teléfono móvil, con notificaciones en tiempo real y control administrativo centralizado.',
    achievements: [
      {
        title: 'App Móvil del Afiliado (React Native / Expo)',
        detail:
          'Desarrollé módulos clave en la aplicación móvil con Expo y NativeWind: envío y seguimiento de solicitudes, inscripción directa a eventos desde Novedades, editor y subida de fotos de perfil del afiliado y flujo completo de recuperación de contraseña dentro de la app.',
      },
      {
        title: 'Sistema de Notificaciones Push de Extremo a Extremo',
        detail:
          'Implementé la arquitectura de notificaciones push conectando la API en NestJS con Firebase y Expo para alertar al instante sobre respuestas a solicitudes y cambios de estado de afiliación (suspensión/reactivación), gestionando el registro y baja segura de tokens al cerrar sesión.',
      },
      {
        title: 'API REST (NestJS + Prisma) y Panel Administrativo (Next.js)',
        detail:
          'Construí endpoints y vistas para el directorio de comercios, gestión de beneficios de afiliación, bandeja administrativa con permisos granulares por categoría y verificación pública de afiliados.',
      },
      {
        title: 'Compilación Móvil y Estabilidad Continua',
        detail:
          'Configuré builds de Android en EAS, integración de credenciales de Firebase en entornos Expo y estabilización de suites de pruebas automatizadas con Vitest.',
      },
    ],
    technologies: ['NestJS', 'Prisma', 'PostgreSQL', 'Next.js', 'React Native', 'Expo', 'TypeScript', 'Tailwind'],
  },
  {
    date: '2025',
    role: 'Full Stack Developer',
    company: 'Centro Cooperativo de Salud Cecosesola',
    location: 'Lara, Venezuela',
    type: 'Corporativo · Pasantías / Producción',
    summary:
      'Diseño e implementación de Stocky, un sistema corporativo de inventario multi-depósito creado para resolver el descontrol logístico y la valoración multimoneda entre distintos departamentos de salud, complementado con participación en la creación de la página web institucional.',
    impact:
      'Control en tiempo real del stock entre almacenes, reducción de errores operativos en transferencias y trazabilidad financiera auditable en Bolívares y Dólares.',
    achievements: [
      {
        title: 'Stocky — Inventario Multi-Depósito (Arquitectura Polirepo)',
        detail:
          'Desarrollé de principio a fin la API REST en Django REST Framework + PostgreSQL y el frontend en Next.js + TypeScript + shadcn/ui para sincronizar existencias por paquetes y unidades físicas entre múltiples depósitos y departamentos.',
      },
      {
        title: 'Integridad Operativa y Costeo Multimoneda (Tasa BCV)',
        detail:
          'Implementé transacciones atómicas para Entradas, Salidas y Transferencias con reversiones auditables (sin perder historial), sincronización de tasa BCV, cálculo automático de costos en Bs/USD, valoración LIFO y alertas de stock mínimo.',
      },
      {
        title: 'Seguridad RBAC, Carga Masiva y Página Web Institucional',
        detail:
          'Construí autenticación JWT con roles dinámicos y aislamiento por departamentos permitidos, importación masiva (Bulk Import) de productos y movimientos, exportación a Excel, y participé en la construcción de la página web institucional con Angular y Tailwind CSS.',
      },
    ],
    links: [
      { url: 'https://demo-stocky.vercel.app/dashboard', type: 'web', label: 'Ver Demo Stocky' },
    ],
    technologies: ['Django', 'Python', 'PostgreSQL', 'Next.js', 'TypeScript', 'Angular', 'Tailwind'],
  },
];

export const STACK_GROUPS = [
  {
    label: 'Frontend & UI',
    items: ['Next.js', 'React', 'TypeScript', 'Astro', 'Tailwind', 'Angular', 'Vue.js', 'JavaScript'],
  },
  {
    label: 'Backend, Datos & Cloud',
    items: ['FastAPI', 'Django', 'Python', 'Laravel', 'PostgreSQL', 'MySQL', 'Docker', 'Cloudflare'],
  },
];
