export type Lang = 'es' | 'en';

export interface LocalizedText {
  es: string;
  en: string;
}

export const TRANSLATIONS = {
  es: {
    meta: {
      title: 'Luis Rodríguez — Desarrollador Full Stack',
      description:
        'Portafolio de Luis Rodríguez — Desarrollador Web Full Stack enfocado en arquitecturas modernas, rendimiento, diseño funcional y flujos potenciados con IA.',
    },
    nav: {
      ariaLabel: 'Navegación principal',
      home: 'Inicio',
      projects: 'Proyectos',
      experience: 'Experiencia',
      ai: 'IA',
      about: 'Sobre mí',
      contact: 'Contacto',
    },
    langSwitcher: {
      ariaLabel: 'Cambiar idioma del portafolio',
      esLabel: 'Cambiar a Español',
      enLabel: 'Switch to English',
    },
    hero: {
      availability: 'Disponible para proyectos · Lara, VE',
      roleYear: 'Full Stack Developer · 2026',
      taglineHtml:
        'Software claro, <span class="text-cobalt-300 font-medium">rápido</span> y real.',
      bioHtml:
        'TSU en Informática especializado en desarrollo <strong class="text-white font-medium">Frontend</strong> e integración <strong class="text-white font-medium">Full Stack</strong>. Diseño sistemas empresariales y aplicaciones web con Next.js, Astro, Django y Laravel, acelerando la entrega con <strong class="text-cobalt-300 font-medium">flujos agénticos de IA</strong>.',
      exploreProjects: 'Explorar proyectos',
      viewCv: 'Ver CV',
      portraitAlt: 'Luis Rodríguez — Desarrollador Full Stack',
      scrollHint: 'Desliza para explorar',
    },
    projects: {
      eyebrow: '02 / Trabajo Seleccionado',
      title: 'Proyectos',
      filterAria: 'Filtrar proyectos',
      filterAll: 'Todos',
      filterCorp: 'Corporativos',
      filterUni: 'Universidad',
      catCorp: 'Corporativo',
      catUni: 'Universidad',
      viewDetail: 'Ver detalle',
      prevAria: 'Proyecto anterior',
      nextAria: 'Proyecto siguiente',
      dotsAria: 'Seleccionar proyecto',
      dragHint: 'Arrastra con el mouse o haz clic en una tarjeta',
      modal: {
        closeAria: 'Cerrar detalle del proyecto',
        prevShotAria: 'Captura anterior',
        nextShotAria: 'Captura siguiente',
        problem: 'El Problema',
        solution: 'La Solución & Impacto',
        architecture: 'Arquitectura & Enfoque',
        highlights: 'Aspectos Clave',
        technologies: 'Tecnologías',
      },
    },
    experience: {
      eyebrow: '03 / Trayectoria',
      title: 'Experiencia',
      subtitle:
        'Sistemas empresariales en producción, plataformas web/móvil y arquitectura de producto. Selecciona cualquier etapa para leer el detalle.',
      impactLabel: 'Valor aportado',
      stackLabel: 'Stack aplicado',
    },
    ai: {
      eyebrow: '04 / Ingeniería con IA',
      title: 'IA & Flujos Agénticos',
      subtitle:
        'Uso estratégico de agentes, skills reutilizables e ingeniería de contexto para diseñar, construir y validar software en producción con mayor velocidad y criterio técnico.',
      pillarsLabel: 'Metodología de trabajo',
      toolsLabel: 'Ecosistema de herramientas',
      certsLabel: 'Certificaciones verificadas · Anthropic Education',
      verifiedBadge: 'Verificado',
      verifyLink: 'Verificar credencial',
    },
    about: {
      eyebrow: '05 / Perfil & Stack',
      title: 'Sobre mí',
      tag: 'Autodidacta · Enfoque en producto y arquitectura',
      bio1Html:
        'Soy <strong class="text-white font-medium">Técnico Superior Universitario en Informática</strong> enfocado en el desarrollo <strong class="text-white font-medium">Frontend</strong> con sólida capacidad <strong class="text-white font-medium">Full Stack</strong>.',
      bio2Html:
        'He participado en el ciclo completo de software real — desde el modelado de bases de datos y APIs hasta interfaces rápidas y limpias — construyendo sistemas de inventario corporativos, plataformas InsurTech y aplicaciones web/móvil.',
      bio3Html:
        'Más allá de escribir código, me importa elegir la herramienta correcta para cada problema. Actualmente combino la velocidad de <strong class="text-cobalt-300 font-medium">Astro</strong> y <strong class="text-cobalt-300 font-medium">Next.js</strong> en el frontend con la solidez de <strong class="text-cobalt-300 font-medium">FastAPI</strong>, <strong class="text-cobalt-300 font-medium">Django</strong> y <strong class="text-cobalt-300 font-medium">NestJS</strong> en el backend, potenciando cada etapa con flujos de IA.',
    },
    contact: {
      eyebrow: '06 / Contacto',
      title: '¿Construimos algo juntos?',
      subtitle:
        'Abierto a oportunidades como desarrollador Full Stack / Frontend y proyectos freelance.',
      copyright: '© 2026 Luis Rodríguez · Hecho con Astro, GSAP & Lenis',
      backToTop: 'Volver arriba ↑',
    },
  },
  en: {
    meta: {
      title: 'Luis Rodríguez — Full Stack Developer',
      description:
        'Portfolio of Luis Rodríguez — Full Stack Web Developer focused on modern architectures, performance, functional design, and AI-powered engineering workflows.',
    },
    nav: {
      ariaLabel: 'Main navigation',
      home: 'Home',
      projects: 'Projects',
      experience: 'Experience',
      ai: 'AI',
      about: 'About',
      contact: 'Contact',
    },
    langSwitcher: {
      ariaLabel: 'Switch portfolio language',
      esLabel: 'Cambiar a Español',
      enLabel: 'Switch to English',
    },
    hero: {
      availability: 'Available for projects · Lara, VE',
      roleYear: 'Full Stack Developer · 2026',
      taglineHtml:
        'Clear, <span class="text-cobalt-300 font-medium">fast</span> and real software.',
      bioHtml:
        'Computer Science Technician specialized in <strong class="text-white font-medium">Frontend</strong> development and <strong class="text-white font-medium">Full Stack</strong> integration. I build enterprise systems and web applications with Next.js, Astro, Django, and Laravel, accelerating delivery through <strong class="text-cobalt-300 font-medium">agentic AI workflows</strong>.',
      exploreProjects: 'Explore projects',
      viewCv: 'View Resume',
      portraitAlt: 'Luis Rodríguez — Full Stack Developer',
      scrollHint: 'Scroll to explore',
    },
    projects: {
      eyebrow: '02 / Selected Work',
      title: 'Projects',
      filterAria: 'Filter projects',
      filterAll: 'All',
      filterCorp: 'Corporate',
      filterUni: 'University',
      catCorp: 'Corporate',
      catUni: 'University',
      viewDetail: 'View details',
      prevAria: 'Previous project',
      nextAria: 'Next project',
      dotsAria: 'Select project',
      dragHint: 'Drag with your mouse or click a card',
      modal: {
        closeAria: 'Close project details',
        prevShotAria: 'Previous screenshot',
        nextShotAria: 'Next screenshot',
        problem: 'The Problem',
        solution: 'Solution & Impact',
        architecture: 'Architecture & Approach',
        highlights: 'Key Highlights',
        technologies: 'Technologies',
      },
    },
    experience: {
      eyebrow: '03 / Career Path',
      title: 'Experience',
      subtitle:
        'Production enterprise systems, web/mobile platforms, and product architecture. Select any stage to inspect the details.',
      impactLabel: 'Value delivered',
      stackLabel: 'Applied stack',
    },
    ai: {
      eyebrow: '04 / AI Engineering',
      title: 'AI & Agentic Workflows',
      subtitle:
        'Strategic use of coding agents, reusable skills, and context engineering to design, build, and validate production software with higher speed and engineering rigor.',
      pillarsLabel: 'Working methodology',
      toolsLabel: 'AI tool ecosystem',
      certsLabel: 'Verified Certifications · Anthropic Education',
      verifiedBadge: 'Verified',
      verifyLink: 'Verify credential',
    },
    about: {
      eyebrow: '05 / Profile & Stack',
      title: 'About me',
      tag: 'Self-taught · Product & architecture mindset',
      bio1Html:
        'I am a <strong class="text-white font-medium">Computer Science Technician (TSU)</strong> focused on <strong class="text-white font-medium">Frontend</strong> development with strong <strong class="text-white font-medium">Full Stack</strong> capabilities.',
      bio2Html:
        'I have worked across the full lifecycle of real-world software — from database modeling and APIs to fast, clean interfaces — building corporate inventory systems, InsurTech platforms, and web/mobile applications.',
      bio3Html:
        'Beyond writing code, I care about choosing the right tool for each problem. I currently combine the speed of <strong class="text-cobalt-300 font-medium">Astro</strong> and <strong class="text-cobalt-300 font-medium">Next.js</strong> on the frontend with the solidity of <strong class="text-cobalt-300 font-medium">FastAPI</strong>, <strong class="text-cobalt-300 font-medium">Django</strong>, and <strong class="text-cobalt-300 font-medium">NestJS</strong> on the backend, enhancing every stage with AI workflows.',
    },
    contact: {
      eyebrow: '06 / Contact',
      title: 'Shall we build something together?',
      subtitle:
        'Open to Full Stack / Frontend developer opportunities and freelance projects.',
      copyright: '© 2026 Luis Rodríguez · Built with Astro, GSAP & Lenis',
      backToTop: 'Back to top ↑',
    },
  },
} as const;

export function getTranslation(lang: Lang, key: string): string | undefined {
  const parts = key.split('.');
  let current: unknown = TRANSLATIONS[lang];
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}
