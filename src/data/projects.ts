import type { ImageMetadata } from 'astro';
import advproImg from '../assets/proyects/advpro.png';
import stockyTransferenciaImg from '../assets/proyects/stocky/stocky-transferencia.png';
import stockyEntradaImg from '../assets/proyects/stocky/stocky-entrada.png';
import stockyAlmacenImg from '../assets/proyects/stocky/stocky-almacen.png';
import stockyMovimientosImg from '../assets/proyects/stocky/stocky-movimientos.png';

export type ProjectCategory = 'corporativo' | 'universidad';

export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'web' | 'video';
}

export interface ProjectScreenshot {
  image: ImageMetadata;
  caption: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  organization: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  architecture: string;
  tags: string[];
  image?: ImageMetadata;
  gallery?: ProjectScreenshot[];
  accentLabel: string;
  links?: ProjectLink[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cecosesola-inventario',
    index: '01',
    title: 'Stocky',
    subtitle: 'Sistema de inventario multi-depósito, multimoneda y trazabilidad auditable',
    category: 'corporativo',
    year: '2025',
    organization: 'Centro Cooperativo de Salud Cecosesola',
    role: 'Full Stack Developer',
    summary:
      'Plataforma polirepo de gestión logística multi-depósito que sincroniza stock por departamentos en tiempo real, con movimientos atómicos reversibles, costeo multimoneda (Bs/USD — tasa BCV) y control de acceso granular.',
    problem:
      'La operación entre múltiples depósitos y departamentos de salud dependía de controles dispersos, lo que dificultaba conocer el stock real por sede, rastrear transferencias internas, valorar el inventario en un entorno multimoneda (Bs/USD) y auditar correcciones sin perder historial.',
    solution:
      'Centralicé todo el ciclo logístico en una plataforma web moderna que valida existencias en tiempo real antes de cada despacho, registra costos automáticamente con tasa BCV, permite revertir movimientos con trazabilidad contable completa y acelera la carga operativa mediante importación masiva desde Excel.',
    highlights: [
      'Motor de transacciones atómicas (Entradas, Salidas y Transferencias multi-depósito) con reversiones auditables que preservan la integridad histórica sin sobrescribir registros.',
      'Control financiero multimoneda (Bs / USD) con sincronización e historial de tasas de cambio BCV, facturación, valoración de stock y seguimiento de costo máximo por producto y almacén.',
      'Seguridad con autenticación JWT y RBAC dinámico: roles personalizables con permisos granulares y aislamiento estricto por departamentos permitidos para cada usuario.',
      'Importación masiva (Bulk Import) de productos y movimientos, control por SKU y presentaciones por empaque, alertas de stock mínimo y exportación de reportes a Excel.',
    ],
    architecture:
      'Arquitectura polirepo desacoplada orientada a escalabilidad: API RESTful en Django REST Framework + PostgreSQL con bloques transaccionales atómicos y JWT (inv-api), consumida por una aplicación web en Next.js (App Router), React 19, TypeScript, Tailwind CSS v4 y shadcn/ui (inv-web-app).',
    tags: ['Next.js', 'TypeScript', 'Django', 'PostgreSQL', 'Tailwind'],
    image: stockyTransferenciaImg,
    gallery: [
      {
        image: stockyTransferenciaImg,
        caption: 'Transferencia multi-depósito en vivo (Almacén Principal → Informática) con stock de origen y destino',
      },
      {
        image: stockyEntradaImg,
        caption: 'Registro de entrada con tasa BCV automática y cálculo instantáneo de subtotales en Bs y USD',
      },
      {
        image: stockyAlmacenImg,
        caption: 'Panel de Almacén con KPIs de paquetes, unidades físicas, valoración LIFO y exportación a Excel',
      },
      {
        image: stockyMovimientosImg,
        caption: 'Cabecera de movimientos (Entrada, Salida y Transferencia) con creación de productos en caliente',
      },
    ],
    accentLabel: 'POLIREPO · SISTEMA CORPORATIVO',
    links: [
      { label: 'Ver Demo', url: 'https://demo-stocky.vercel.app/dashboard', type: 'web' },
    ],
  },
  {
    id: 'data-seguro',
    index: '02',
    title: 'Data Seguro',
    subtitle: 'Plataforma empresarial integral para corretaje de seguros (InsurTech)',
    category: 'corporativo',
    year: '2026',
    organization: 'Willian Meza & Asociados',
    role: 'Full Stack Developer',
    summary:
      'Sistema polirepo core para corretaje de seguros que centraliza pólizas, clientes, siniestros, recibos, comisiones, cotizaciones de vehículos/salud, automatización documental con IA y atención omnicanal.',
    problem:
      'Una firma de corretaje maneja cientos de pólizas, renovaciones, recibos, siniestros y documentos de múltiples aseguradoras. Operar con procesos manuales y herramientas desconectadas genera retrasos en cotizaciones, pérdida de seguimiento comercial y alto riesgo de errores en comisiones y vencimientos.',
    solution:
      'Participé en el desarrollo de una plataforma InsurTech integral que unifica la cartera de clientes, automatiza la lectura de documentos de aseguradoras mediante IA, integra comunicación por WhatsApp/Chatwoot y correo con analíticas, y ofrece a los clientes un portal propio para consultar sus pólizas y trámites.',
    highlights: [
      'Gestión operativa 360° del negocio asegurador: cartera de clientes con carga masiva en Excel, pólizas, recibos, siniestros (claims), comisiones, certificados, cotizaciones de salud/vehículos, seguimientos y reportes ejecutivos.',
      'Automatización e integraciones clave: extracción inteligente de datos en documentos con IA, actualización de tasa BCV, integración con Chatwoot / WhatsApp, seguimiento de rebotes/analíticas de correo y gestión documental en AWS S3 con presigned URLs.',
      'Seguridad empresarial y confiabilidad: autenticación JWT + NextAuth, protección CSRF, rate limiting, bloqueo de cuentas, control de acceso basado en roles (RBAC) y trazabilidad de actividad.',
      'Calidad continua en producción: analítica de producto con PostHog y suites de pruebas unitarias y End-to-End automatizadas con Vitest y Playwright.',
    ],
    architecture:
      'Arquitectura polirepo cloud-ready: backend de alto rendimiento en FastAPI (Python) + PostgreSQL con SQLAlchemy/Alembic, Docker y AWS S3 (ds-api), conectado a una web app standalone en Next.js 15, React, TypeScript, Material UI (MUI), TanStack Query y Redux Toolkit (ds-web-app).',
    tags: ['FastAPI', 'Python', 'PostgreSQL', 'Next.js', 'TypeScript', 'MUI', 'Docker'],
    accentLabel: 'POLIREPO · INSURTECH',
  },
  {
    id: 'wm-suite',
    index: '03',
    title: 'WM Suite',
    subtitle: 'Monorepo corporativo de productos digitales y sistema de diseño Nexo',
    category: 'corporativo',
    year: '2026',
    organization: 'Willian Meza & Asociados',
    role: 'Full Stack Developer',
    summary:
      'Monorepo en Nx que unifica el ecosistema digital de la firma: sitio web institucional, sistema de diseño propio Nexo, CMS corporativo en Payload, wiki interna y herramientas desplegadas en Cloudflare Edge.',
    problem:
      'Al crecer el número de productos web internos y públicos (sitio institucional, portal de publicidad regulada, wiki operativa y generador de firmas), mantener repositorios separados duplicaba código, rompía la consistencia visual de marca y complicaba los despliegues y permisos.',
    solution:
      'Consolidamos todo el ecosistema en un monorepo escalable con paquetes compartidos y un sistema de diseño propio (Nexo), reduciendo el tiempo de entrega de nuevas aplicaciones, estandarizando la identidad visual y automatizando publicaciones seguras en el edge con Cloudflare.',
    highlights: [
      'Sistema de diseño propio Nexo (@wm/nexo, @wm/tokens, @wm/icons, @wm/core): componentes reutilizables, tokens de marca e iconografía centralizada documentados en Storybook.',
      'CMS corporativo con Payload CMS 3, Next.js 16 y PostgreSQL (+ AWS S3/SES) para administrar piezas de publicidad divulgada, generar actas e informes oficiales en PDF y sincronizar con Meta.',
      'Ecosistema multi-producto: sitio web institucional (willianmeza.com) y portal de publicidad en Astro + React, Wiki interna de onboarding y generador de firmas de correo con Cloudflare Workers y almacenamiento R2.',
      'Ingeniería de despliegue y seguridad: pipelines CI/CD en GitHub Actions hacia Cloudflare Pages/Workers con acceso restringido mediante Cloudflare Zero Trust Access para apps internas.',
    ],
    architecture:
      'Monorepo gestionado con Nx + pnpm workspaces en TypeScript estricto, combinando Astro, Next.js 16, React 19, Payload CMS, Tailwind CSS v4, Storybook, Vitest y despliegue serverless en Cloudflare Pages, Workers y R2.',
    tags: ['Nx', 'Astro', 'Next.js', 'TypeScript', 'Payload CMS', 'Storybook', 'Cloudflare', 'Tailwind'],
    accentLabel: 'MONOREPO · DESIGN SYSTEM',
    links: [
      { label: 'Visitar Sitio', url: 'https://willianmeza.com', type: 'web' },
    ],
  },
  {
    id: 'audiovisualpro',
    index: '04',
    title: 'AudioVisualPro',
    subtitle: 'Gestión administrativa, contractual y contable para productoras',
    category: 'universidad',
    year: '2024',
    organization: 'Proyecto Universitario · IUJO',
    role: 'Full Stack Developer',
    summary:
      'Solución web integral para productoras audiovisuales que unifica el ciclo de contratos por fase de producción, contabilidad (libro diario y mayor), control de equipos y reportes financieros en PDF.',
    problem:
      'Las productoras audiovisuales suelen gestionar presupuestos, contratos con cláusulas de derechos de autor, alquiler de equipos y contabilidad en hojas de cálculo separadas, dificultando medir la rentabilidad real de cada proyecto.',
    solution:
      'Diseñé una plataforma administrativa y contable unificada que enlaza cada proyecto audiovisual con sus contratos, clientes, personal, equipos y asientos contables, generando métricas en tiempo real y reportes financieros listos para auditoría.',
    highlights: [
      'Gestión de contratos personalizados por fases (preproducción, producción y postproducción) incluyendo cláusulas de derechos de autor y estados de cumplimiento.',
      'Módulo contable integrado con libro diario, libro mayor, balance de contratos y cálculo de rentabilidad por proyecto.',
      'Dashboard analítico con gráficos de ingresos mensuales, control de inventario de equipos, reportes exportables en PDF y control de acceso por roles.',
    ],
    architecture:
      'Aplicación web MVC desarrollada en Laravel (PHP) y MySQL con vistas Blade, Tailwind CSS y gráficos interactivos, estructurada de forma modular por dominio administrativo y contable.',
    tags: ['Laravel', 'PHP', 'MySQL', 'Tailwind'],
    image: advproImg,
    accentLabel: 'PROYECTO UNIVERSITARIO',
  },
  {
    id: 'clinivet',
    index: '05',
    title: 'Clinivet Veterinaria',
    subtitle: 'Sistema de gestión clínica + portal comercial de servicios veterinarios',
    category: 'universidad',
    year: '2024',
    organization: 'Instituto Universitario Jesús Obrero (IUJO)',
    role: 'Full Stack Developer',
    summary:
      'Plataforma web de doble entorno que digitaliza historias clínicas, facturación interna y catálogo público comercial para clínicas veterinarias.',
    problem:
      'El registro manual de historiales médicos de mascotas y la facturación desconectada del catálogo de servicios provocan tiempos de espera largos en consulta y dificultan dar visibilidad online a los servicios de la clínica.',
    solution:
      'Construí una plataforma con dos entornos integrados: un panel administrativo seguro para médicos y personal operativo (historias clínicas y facturación ágil) y un portal público orientado a clientes con catálogo actualizado de servicios y productos.',
    highlights: [
      'Digitalización de historias clínicas de pacientes y automatización de facturación para agilizar la atención en consulta y reducir errores administrativos.',
      'Catálogo público comercial de servicios y productos veterinarios diseñado para captar y orientar a clientes.',
      'Separación estricta de entornos, gestión segura de sesiones y validaciones de acceso diferenciadas para personal médico y usuarios finales.',
    ],
    architecture:
      'Desarrollado con Laravel (PHP), MySQL y Bootstrap bajo patrón MVC, aislando las rutas y permisos del panel administrativo frente al portal público.',
    tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    accentLabel: 'PROYECTO UNIVERSITARIO',
    links: [
      { label: 'Código Fuente', url: 'https://github.com/Luisrc07/ProyectoClinivet_Universidad', type: 'github' },
    ],
  },
];
