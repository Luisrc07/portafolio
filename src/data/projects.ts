import type { ImageMetadata } from 'astro';
import type { LocalizedText } from '../i18n/translations';
import advproImg from '../assets/proyects/advpro.png';
import stockyTransferenciaImg from '../assets/proyects/stocky/stocky-transferencia.png';
import stockyEntradaImg from '../assets/proyects/stocky/stocky-entrada.png';
import stockyAlmacenImg from '../assets/proyects/stocky/stocky-almacen.png';
import stockyMovimientosImg from '../assets/proyects/stocky/stocky-movimientos.png';

export type ProjectCategory = 'corporativo' | 'universidad';

export interface ProjectLink {
  label: LocalizedText;
  url: string;
  type: 'github' | 'web' | 'video';
}

export interface ProjectScreenshot {
  image: ImageMetadata;
  caption: LocalizedText;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: LocalizedText;
  category: ProjectCategory;
  year: string;
  organization: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  highlights: LocalizedText[];
  architecture: LocalizedText;
  tags: string[];
  image?: ImageMetadata;
  gallery?: ProjectScreenshot[];
  accentLabel: LocalizedText;
  links?: ProjectLink[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cecosesola-inventario',
    index: '01',
    title: 'Stocky',
    subtitle: {
      es: 'Sistema corporativo de inventario multi-almacén con control financiero en Bs/USD y auditoría completa',
      en: 'Corporate multi-warehouse inventory system with Bs/USD financial control and full auditability',
    },
    category: 'corporativo',
    year: '2025',
    organization: {
      es: 'Centro Cooperativo de Salud Cecosesola',
      en: 'Cecosesola Cooperative Health Center',
    },
    role: {
      es: 'Full Stack Developer',
      en: 'Full Stack Developer',
    },
    summary: {
      es: 'Plataforma web que controla en tiempo real el inventario entre múltiples almacenes y departamentos de salud. Evita desabastecimientos y errores de conteo, calcula costos automáticamente en Bolívares y Dólares (tasa BCV) y registra cada movimiento de forma auditable.',
      en: 'Web platform that tracks inventory in real time across multiple warehouses and health departments. Prevents stockouts and counting errors, automatically calculates costs in Bolívares and USD (BCV rate), and keeps every movement fully auditable.',
    },
    problem: {
      es: 'El control de insumos entre varios almacenes y departamentos médicos se llevaba de forma dispersa. Esto impedía saber con certeza cuánto stock real había en cada sede, generaba errores al transferir productos entre áreas, complicaba calcular el valor del inventario en dos monedas (Bs/USD) y dificultaba corregir errores sin perder el rastro contable.',
      en: 'Supply tracking across multiple warehouses and medical departments was fragmented. Teams could not see accurate stock per location, internal transfers were error-prone, valuing inventory in two currencies (Bs/USD) required manual work, and correcting mistakes risked losing accounting history.',
    },
    solution: {
      es: 'Centralicé toda la operación logística en un único sistema web que valida existencias antes de autorizar cualquier despacho o transferencia, actualiza costos automáticamente con la tasa oficial del BCV, permite revertir movimientos erróneos conservando el historial para auditorías y ahorra horas de trabajo operativo mediante carga masiva desde Excel.',
      en: 'I centralized the entire logistics operation into a single web system that verifies available stock before any dispatch or transfer, updates costs automatically with the official BCV exchange rate, allows reversing mistaken entries while preserving audit history, and saves hours of manual data entry through Excel bulk imports.',
    },
    highlights: [
      {
        es: 'Control exacto de movimientos sin pérdida de historial: gestiona Entradas, Salidas y Transferencias entre almacenes validando stock en tiempo real. Si ocurre un error operativo, el movimiento puede revertirse dejando registro completo para auditorías.',
        en: 'Accurate movement tracking with zero lost history: manages Inbound, Outbound, and Inter-Warehouse Transfers with live stock checks. Operational mistakes can be safely reversed while keeping a full audit trail.',
      },
      {
        es: 'Valoración financiera automática en dos monedas (Bs / USD): sincroniza e guarda el historial de la tasa BCV, calcula costos, facturación, valoración de inventario (LIFO) y costo máximo por producto sin depender de hojas de cálculo manuales.',
        en: 'Automatic dual-currency financial valuation (Bs / USD): syncs and stores BCV exchange rate history, calculates costs, invoicing, LIFO inventory valuation, and peak product cost without manual spreadsheets.',
      },
      {
        es: 'Seguridad y permisos por departamento: cada usuario accede únicamente a los almacenes y acciones autorizadas según su rol, protegiendo información sensible y evitando modificaciones accidentales en otras áreas.',
        en: 'Department-level security and permissions: each user can only view and operate within their assigned warehouses and role permissions, protecting sensitive data and preventing cross-department errors.',
      },
      {
        es: 'Ahorro de tiempo en operación diaria: incluye carga masiva desde Excel para productos y movimientos, control por código SKU y empaques (cajas/unidades), alertas automáticas de stock mínimo y exportación de reportes listos para gerencia.',
        en: 'Faster daily operations: features Excel bulk imports for products and movements, SKU and packaging-unit tracking (boxes/units), automatic low-stock alerts, and management-ready Excel report exports.',
      },
    ],
    architecture: {
      es: 'Sistema dividido en dos aplicaciones independientes para facilitar el mantenimiento y el crecimiento futuro: un servidor de datos seguro (Django REST Framework + PostgreSQL) que garantiza operaciones exactas sin duplicados, conectado a una interfaz web rápida y fácil de usar (Next.js, React 19, TypeScript y Tailwind CSS).',
      en: 'Built as two decoupled applications for long-term maintainability and scalability: a secure data backend (Django REST Framework + PostgreSQL) ensuring accurate, conflict-free operations, connected to a fast, intuitive web interface (Next.js, React 19, TypeScript, and Tailwind CSS).',
    },
    tags: ['Next.js', 'TypeScript', 'Django', 'PostgreSQL', 'Tailwind'],
    image: stockyTransferenciaImg,
    gallery: [
      {
        image: stockyTransferenciaImg,
        caption: {
          es: 'Transferencia entre almacenes en vivo (Almacén Principal → Informática) mostrando existencias exactas de origen y destino',
          en: 'Live inter-warehouse transfer (Main Warehouse → IT) displaying exact source and destination stock',
        },
      },
      {
        image: stockyEntradaImg,
        caption: {
          es: 'Registro de entrada con tasa BCV automática y cálculo inmediato de costos en Bolívares y Dólares',
          en: 'Inbound entry with automatic BCV rate and instant cost calculations in Bolívares and USD',
        },
      },
      {
        image: stockyAlmacenImg,
        caption: {
          es: 'Panel gerencial de Almacén con indicadores de paquetes, unidades físicas, valoración financiera y exportación a Excel',
          en: 'Warehouse management dashboard with package/unit KPIs, financial valuation, and Excel export',
        },
      },
      {
        image: stockyMovimientosImg,
        caption: {
          es: 'Gestión ágil de movimientos (Entrada, Salida y Transferencia) permitiendo crear productos nuevos sin interrumpir el registro',
          en: 'Streamlined movement entry (Inbound, Outbound, Transfer) allowing new product creation without interrupting the workflow',
        },
      },
    ],
    accentLabel: {
      es: 'SISTEMA CORPORATIVO · LOGÍSTICA',
      en: 'ENTERPRISE SYSTEM · LOGISTICS',
    },
    links: [
      {
        label: { es: 'Ver Demo', en: 'View Demo' },
        url: 'https://demo-stocky.vercel.app/dashboard',
        type: 'web',
      },
    ],
  },
  {
    id: 'data-seguro',
    index: '02',
    title: 'Data Seguro',
    subtitle: {
      es: 'Plataforma integral que digitaliza y automatiza la operación completa de una firma de corretaje de seguros',
      en: 'End-to-end platform digitizing and automating the full operation of an insurance brokerage firm',
    },
    category: 'corporativo',
    year: '2026',
    organization: {
      es: 'Willian Meza & Asociados',
      en: 'Willian Meza & Asociados',
    },
    role: {
      es: 'Full Stack Developer',
      en: 'Full Stack Developer',
    },
    summary: {
      es: 'Sistema central de negocio para corretaje de seguros que unifica clientes, pólizas, siniestros, cobros, comisiones y cotizaciones, incorporando lectura automática de documentos con Inteligencia Artificial y atención directa por WhatsApp y correo.',
      en: 'Core business platform for insurance brokerage unifying clients, policies, claims, billing, commissions, and quotes—powered by AI document reading and integrated WhatsApp and email communication.',
    },
    problem: {
      es: 'Una corredora de seguros gestiona cientos de pólizas, vencimientos, recibos, siniestros y documentos emitidos por distintas aseguradoras. Hacerlo manualmente o en herramientas separadas provoca demoras al cotizar, olvidos en renovaciones, errores al calcular comisiones y sobrecarga operativa en la atención al cliente.',
      en: 'An insurance brokerage handles hundreds of policies, renewals, receipts, claims, and documents from multiple insurers. Managing this manually across disconnected tools slows down quoting, risks missed renewals, introduces commission errors, and overloads customer support.',
    },
    solution: {
      es: 'Participé en el desarrollo de una plataforma única que centraliza toda la cartera comercial y administrativa, utiliza Inteligencia Artificial para extraer datos de documentos de aseguradoras sin transcripción manual, conecta la atención al cliente por WhatsApp y correo con métricas reales, y ofrece a los asegurados un portal propio para consultar sus pólizas y trámites.',
      en: 'I contributed to building a unified platform that centralizes commercial and administrative operations, uses AI to extract data from insurer documents without manual typing, connects WhatsApp and email communication with delivery analytics, and gives policyholders a self-service portal to review policies and requests.',
    },
    highlights: [
      {
        es: 'Operación aseguradora 360° en un solo lugar: administra cartera de clientes (con carga masiva desde Excel), pólizas, recibos, siniestros, cálculo de comisiones, certificados, cotizaciones de salud y vehículos, seguimientos comerciales y reportes ejecutivos.',
        en: '360° brokerage operations in one place: manages client portfolios (with Excel bulk import), policies, receipts, claims, commission tracking, certificates, health/auto quotes, sales follow-ups, and executive reports.',
      },
      {
        es: 'Ahorro operativo con Inteligencia Artificial e integraciones: lectura automática de documentos de aseguradoras con IA para reducir errores de carga, actualización diaria de tasa BCV, atención omnicanal integrada con WhatsApp/Chatwoot, envío y seguimiento de correos/rebotes con AWS SES y resguardo seguro de pólizas y archivos en buckets de AWS S3.',
        en: 'Operational efficiency via AI & integrations: AI-powered extraction of insurer documents to cut manual entry errors, daily BCV exchange rate sync, integrated WhatsApp/Chatwoot messaging, transactional email & bounce tracking with AWS SES, and secure document storage in AWS S3 buckets.',
      },
      {
        es: 'Protección de datos sensibles de clientes y finanzas: acceso protegido por roles y permisos, bloqueo ante intentos sospechosos, control de sesiones y registro auditable de actividad para cumplimiento y trazabilidad interna.',
        en: 'Protection of sensitive client and financial data: role-based access control, automated account protection against suspicious attempts, secure session management, and auditable activity logs.',
      },
      {
        es: 'Estabilidad garantizada en producción: monitoreo real del uso del producto (PostHog) y pruebas automatizadas (Vitest y Playwright) que verifican los flujos críticos antes de publicar cambios.',
        en: 'Guaranteed production stability: live product analytics (PostHog) and automated test suites (Vitest and Playwright) verifying critical business flows before every release.',
      },
    ],
    architecture: {
      es: 'Plataforma preparada para crecer en la nube: servidor de alto rendimiento en Python (FastAPI + PostgreSQL + Docker) desplegado en AWS Lightsail con almacenamiento en buckets AWS S3 y correos mediante AWS SES, conectado a una aplicación web moderna y fluida (Next.js 15, React, TypeScript y Material UI).',
      en: 'Cloud-ready platform built to scale: high-performance Python backend (FastAPI + PostgreSQL + Docker) hosted on AWS Lightsail with AWS S3 buckets and AWS SES email delivery, paired with a fast, responsive web application (Next.js 15, React, TypeScript, and Material UI).',
    },
    tags: ['FastAPI', 'Python', 'PostgreSQL', 'Next.js', 'TypeScript', 'AWS S3', 'AWS Lightsail', 'AWS SES', 'Docker'],
    accentLabel: {
      es: 'PLATAFORMA CORE · INSURTECH',
      en: 'CORE PLATFORM · INSURTECH',
    },
  },
  {
    id: 'wm-suite',
    index: '03',
    title: 'WM Suite',
    subtitle: {
      es: 'Ecosistema digital corporativo que unifica la web institucional, el gestor de contenidos y las herramientas internas de la firma',
      en: 'Corporate digital ecosystem unifying the institutional website, content manager, and internal company tools',
    },
    category: 'corporativo',
    year: '2026',
    organization: {
      es: 'Willian Meza & Asociados',
      en: 'Willian Meza & Asociados',
    },
    role: {
      es: 'Full Stack Developer',
      en: 'Full Stack Developer',
    },
    summary: {
      es: 'Ecosistema unificado que concentra todos los productos web de la empresa bajo un mismo estándar visual y técnico: sitio público, sistema de diseño propio (Nexo), gestor de contenidos con generación de actas en PDF, wiki interna y herramientas internas con acceso seguro.',
      en: 'Unified ecosystem bringing together all company web products under one visual and technical standard: public website, custom design system (Nexo), content manager with official PDF report generation, internal wiki, and access-controlled internal tools.',
    },
    problem: {
      es: 'Al expandirse los productos digitales de la firma (sitio web público, portal de publicidad regulada, wiki de capacitación y generador de firmas corporativas), gestionarlos por separado duplicaba el esfuerzo técnico, hacía que cada aplicación se viera diferente y volvía más lentas y costosas las actualizaciones.',
      en: 'As the firm expanded its digital products (public website, regulated advertising portal, onboarding wiki, and email signature generator), maintaining separate projects duplicated effort, broke visual brand consistency, and made updates slower and more expensive.',
    },
    solution: {
      es: 'Unificamos todos los productos en un solo entorno compartido con un catálogo propio de componentes visuales (Nexo). Esto permite lanzar nuevas herramientas en mucho menos tiempo, garantiza que toda la marca mantenga la misma calidad visual y automatiza publicaciones rápidas y seguras en la nube con Cloudflare.',
      en: 'We unified all products into a single shared workspace backed by a custom visual component library (Nexo). This cuts delivery time for new tools, ensures consistent brand quality everywhere, and automates fast, secure cloud releases on Cloudflare.',
    },
    highlights: [
      {
        es: 'Identidad visual consistente y desarrollo más rápido (Sistema de Diseño Nexo): biblioteca propia de componentes, colores e íconos documentados en Storybook que cualquier aplicación de la empresa reutiliza sin rehacer trabajo.',
        en: 'Consistent brand identity & faster delivery (Nexo Design System): custom library of UI components, brand tokens, and icons documented in Storybook so every company app reuses tested building blocks.',
      },
      {
        es: 'Autonomía para el equipo administrativo y cumplimiento regulatorio: gestor de contenidos corporativo (Payload CMS) que permite administrar piezas publicitarias, generar actas e informes oficiales en PDF con un clic y sincronizar con Meta sin depender de desarrolladores.',
        en: 'Administrative autonomy & regulatory compliance: corporate CMS (Payload CMS) enabling staff to manage published advertising, generate official PDF minutes/reports in one click, and sync with Meta without developer intervention.',
      },
      {
        es: 'Ecosistema completo para clientes y empleados: incluye el sitio web público (willianmeza.com), portal de publicidad divulgada, wiki interna para incorporar nuevo personal y generador de firmas de correo corporativo.',
        en: 'Complete ecosystem for clients and staff: powers the public website (willianmeza.com), regulated advertising portal, internal onboarding wiki, and corporate email signature generator.',
      },
      {
        es: 'Publicación automática y acceso corporativo seguro: despliegues continuos mediante GitHub Actions hacia Cloudflare, con control de acceso Zero Trust para que las herramientas internas solo puedan ser usadas por personal autorizado.',
        en: 'Automated releases & secure corporate access: continuous deployments via GitHub Actions to Cloudflare, protected by Zero Trust Access so internal tools remain strictly limited to authorized personnel.',
      },
    ],
    architecture: {
      es: 'Entorno unificado (monorepo con Nx y TypeScript) que comparte código y diseño entre sitios ultrarrápidos en Astro, aplicaciones administrativas en Next.js 16 + Payload CMS + PostgreSQL, y herramientas ligeras desplegadas en la red global de Cloudflare (Pages, Workers y R2).',
      en: 'Unified monorepo workspace (Nx + TypeScript) sharing code and design across ultra-fast Astro sites, Next.js 16 + Payload CMS + PostgreSQL admin apps, and lightweight serverless tools running on Cloudflare’s global edge network (Pages, Workers, and R2).',
    },
    tags: ['Nx', 'Astro', 'Next.js', 'TypeScript', 'Payload CMS', 'Storybook', 'Cloudflare', 'Tailwind'],
    accentLabel: {
      es: 'ECOSISTEMA DIGITAL · DESIGN SYSTEM',
      en: 'DIGITAL ECOSYSTEM · DESIGN SYSTEM',
    },
    links: [
      {
        label: { es: 'Visitar Sitio', en: 'Visit Website' },
        url: 'https://willianmeza.com',
        type: 'web',
      },
    ],
  },
  {
    id: 'audiovisualpro',
    index: '04',
    title: 'AudioVisualPro',
    subtitle: {
      es: 'Sistema administrativo, contractual y contable para medir la rentabilidad real de productoras audiovisuales',
      en: 'Administrative, contract, and accounting system to track true profitability for audiovisual studios',
    },
    category: 'universidad',
    year: '2024',
    organization: {
      es: 'Proyecto Universitario · IUJO',
      en: 'University Project · IUJO',
    },
    role: {
      es: 'Full Stack Developer',
      en: 'Full Stack Developer',
    },
    summary: {
      es: 'Plataforma integral diseñada para productoras audiovisuales que conecta en un solo sistema los contratos por etapa de producción, el inventario de equipos y la contabilidad completa, permitiendo conocer la rentabilidad real de cada proyecto al instante.',
      en: 'All-in-one platform built for audiovisual studios connecting phase-based contracts, equipment inventory, and full accounting in one system—making true per-project profitability visible instantly.',
    },
    problem: {
      es: 'Muchas productoras manejan presupuestos, contratos con cláusulas de derechos de autor, préstamos de equipos y registros contables en archivos de Excel separados. Esto genera desorden administrativo y hace casi imposible saber cuánto ganó o perdió realmente cada producción.',
      en: 'Many production studios manage budgets, copyright contracts, equipment rentals, and accounting in separate spreadsheets. This creates administrative friction and makes it nearly impossible to know whether each production was truly profitable.',
    },
    solution: {
      es: 'Diseñé una plataforma administrativa y contable unificada donde cada producción enlaza automáticamente sus clientes, contratos, equipo humano, cámaras/accesorios y asientos contables, mostrando indicadores claros en tiempo real y reportes financieros en PDF listos para entregar o auditar.',
      en: 'I designed a unified administrative and accounting platform where every production automatically links its clients, contracts, crew, equipment, and accounting entries—delivering clear real-time financial metrics and audit-ready PDF reports.',
    },
    highlights: [
      {
        es: 'Control ordenado de contratos por etapa: gestiona acuerdos personalizados para preproducción, producción y postproducción, incluyendo cláusulas de derechos de autor y seguimiento de cumplimiento.',
        en: 'Structured phase-based contract tracking: manages custom agreements across pre-production, production, and post-production, including copyright clauses and delivery status.',
      },
      {
        es: 'Contabilidad integrada sin doble trabajo: incluye libro diario, libro mayor, balance por contrato y cálculo automático de rentabilidad por proyecto audiovisual.',
        en: 'Integrated accounting with zero duplicate entry: includes general journal, general ledger, contract balance, and automatic per-project profitability calculation.',
      },
      {
        es: 'Visibilidad gerencial inmediata: panel con gráficos de ingresos mensuales, control de inventario de equipos, exportación de reportes financieros en PDF y permisos diferenciados por rol.',
        en: 'Immediate management visibility: dashboard with monthly revenue charts, equipment inventory control, PDF financial report exports, and role-based permissions.',
      },
    ],
    architecture: {
      es: 'Aplicación web modular construida en Laravel (PHP) y MySQL con interfaz clara en Tailwind CSS y gráficos interactivos, organizada por áreas administrativas y contables para facilitar futuras ampliaciones.',
      en: 'Modular web application built with Laravel (PHP) and MySQL with a clean Tailwind CSS interface and interactive charts, organized by administrative and accounting domains for easy expansion.',
    },
    tags: ['Laravel', 'PHP', 'MySQL', 'Tailwind'],
    image: advproImg,
    accentLabel: {
      es: 'PROYECTO UNIVERSITARIO · FINANZAS',
      en: 'UNIVERSITY PROJECT · FINANCE',
    },
  },
  {
    id: 'clinivet',
    index: '05',
    title: 'Clinivet Veterinaria',
    subtitle: {
      es: 'Sistema clínico interno + portal comercial público para agilizar la atención y visibilidad de clínicas veterinarias',
      en: 'Internal clinical system + public commercial portal to speed up care and online visibility for veterinary clinics',
    },
    category: 'universidad',
    year: '2024',
    organization: {
      es: 'Instituto Universitario Jesús Obrero (IUJO)',
      en: 'Jesús Obrero University Institute (IUJO)',
    },
    role: {
      es: 'Full Stack Developer',
      en: 'Full Stack Developer',
    },
    summary: {
      es: 'Plataforma web con dos espacios integrados: un sistema privado para que el equipo médico consulte historias clínicas y facture en segundos, y un catálogo web público para que los dueños de mascotas conozcan los servicios y productos de la clínica.',
      en: 'Web platform with two integrated spaces: a private system allowing veterinary staff to review medical histories and bill in seconds, paired with a public catalog showcasing the clinic’s services and products.',
    },
    problem: {
      es: 'Llevar historias clínicas en papel y facturar en sistemas desconectados del catálogo de servicios retrasa la atención en consulta, aumenta errores de cobro y deja a la clínica sin presencia digital clara para atraer nuevos clientes.',
      en: 'Keeping paper medical records and billing separately from the service catalog slows down appointments, increases billing mistakes, and leaves the clinic without a clear online presence to attract pet owners.',
    },
    solution: {
      es: 'Construí una plataforma que digitaliza la operación diaria del personal médico (expedientes de mascotas y facturación rápida) mientras mantiene actualizado un portal público comercial, separando estrictamente ambos accesos para proteger la privacidad médica.',
      en: 'I built a platform that digitizes daily medical operations (pet records and fast billing) while powering an up-to-date public commercial storefront—strictly separating both environments to protect medical privacy.',
    },
    highlights: [
      {
        es: 'Consultas más rápidas y sin papeleo: digitalización de historias clínicas de mascotas y facturación automatizada para reducir tiempos de espera y errores administrativos.',
        en: 'Faster, paperless consultations: digitized pet medical records and automated billing to shorten wait times and prevent administrative mistakes.',
      },
      {
        es: 'Mayor alcance comercial: catálogo público actualizado de servicios y productos veterinarios que orienta e informa a los clientes antes de acudir a la clínica.',
        en: 'Stronger commercial reach: up-to-date public catalog of veterinary services and products helping pet owners discover services before visiting.',
      },
      {
        es: 'Privacidad y control de acceso: separación estricta entre el portal público y el panel médico interno, garantizando que los historiales clínicos solo sean accesibles por personal autorizado.',
        en: 'Privacy and access control: strict isolation between the public portal and internal clinical panel, ensuring medical histories remain accessible only to authorized staff.',
      },
    ],
    architecture: {
      es: 'Desarrollado con Laravel (PHP), MySQL y Bootstrap bajo una estructura ordenada (MVC) que aísla completamente las rutas, sesiones y permisos del personal médico frente a los visitantes públicos.',
      en: 'Built with Laravel (PHP), MySQL, and Bootstrap using a clean MVC structure that fully isolates medical staff routes, sessions, and permissions from public visitors.',
    },
    tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    accentLabel: {
      es: 'PROYECTO UNIVERSITARIO · SALUD',
      en: 'UNIVERSITY PROJECT · HEALTHCARE',
    },
    links: [
      {
        label: { es: 'Código Fuente', en: 'Source Code' },
        url: 'https://github.com/Luisrc07/ProyectoClinivet_Universidad',
        type: 'github',
      },
    ],
  },
];
