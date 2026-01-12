import {
  siPostgresql,
  siMysql,
  siAstro,
  siDotnet,
  siJavascript,
  siLaravel,
  siDjango,
  siTailwindcss,
  siNodedotjs,
  siVuedotjs,
  siExpress,
  siReact,
  siStripe,
  siNextdotjs,
  siSanity,
  siHtml5,
  siCss,
  siPython,
  siPhp,
  siAngular,
  siBootstrap,
  siNetapp,
  
} from 'simple-icons/icons';

// Material Design Icons (Apache 2.0) path for a neutral C# badge
const CSHARP_ICON_PATH =
  'M5,3A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3H5M11.63,7C13.5,7 14.83,8.06 15.1,9.65H13.6C13.35,8.84 12.67,8.5 11.66,8.5C10.5,8.5 9.75,9.3 9.75,10.75C9.75,12.2 10.5,13 11.66,13C12.67,13 13.35,12.66 13.6,11.85H15.1C14.83,13.45 13.5,14.5 11.63,14.5C9.47,14.5 8,13 8,10.75C8,8.5 9.47,7 11.63,7M16.83,7.16H18.08L17.64,9.13H18.84L19.28,7.16H20.53L20.09,9.13H21.25L21,10.28H19.8L19.38,12.13H20.58L20.33,13.28H19.13L18.69,15.25H17.44L17.88,13.28H16.68L16.24,15.25H14.99L15.43,13.28H14.2L14.5,12.13H15.73L16.15,10.28H14.95L15.2,9.13H16.43L16.83,7.16Z';

// Windows logo path (from Simple Icons v9) for Windows Forms badge
const WINDOWS_ICON_PATH =
  'M0 3.449 9.651 2.14v9.52H0Zm11.379-1.54L23.65.002v11.34H11.38Zm-11.38 12.64h9.65v9.522l-9.65-1.308Zm11.379.883H23.65V24L11.38 22.69Z';

export const TECH_ICONS: Record<string, string> = {
  // Basados en Simple Icons (oficiales o ampliamente aceptados)

  // Bases de datos
  PostgreSQL: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="PostgreSQL"><path d="${siPostgresql.path}"/></svg>`,
  MySQL: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="MySQL"><path d="${siMysql.path}"/></svg>`,

  // Frameworks / Librerías
  Astro: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Astro"><path d="${siAstro.path}"/></svg>`,
  JavaScript: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="JavaScript"><path d="${siJavascript.path}"/></svg>`,
  Laravel: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Laravel"><path d="${siLaravel.path}"/></svg>`,
  Django: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Django"><path d="${siDjango.path}"/></svg>`,
  Tailwind: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Tailwind CSS"><path d="${siTailwindcss.path}"/></svg>`,
  'Node.js': `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Node.js"><path d="${siNodedotjs.path}"/></svg>`,
  'Vue.js': `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Vue.js"><path d="${siVuedotjs.path}"/></svg>`,
  Express: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Express"><path d="${siExpress.path}"/></svg>`,
  React: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="React"><path d="${siReact.path}"/></svg>`,
  Stripe: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Stripe"><path d="${siStripe.path}"/></svg>`,
  'Next.js': `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Next.js"><path d="${siNextdotjs.path}"/></svg>`,
  'Sanity CMS': `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Sanity"><path d="${siSanity.path}"/></svg>`,
  HTML5: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="HTML5"><path d="${siHtml5.path}"/></svg>`,
  CSS: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="CSS"><path d="${siCss.path}"/></svg>`,
  Python: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Python"><path d="${siPython.path}"/></svg>`,
  PHP: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="PHP"><path d="${siPhp.path}"/></svg>`,
  'C#': `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="C#"><path d="${CSHARP_ICON_PATH}"/></svg>`,
  Angular: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Angular"><path d="${siAngular.path}"/></svg>`,
  Bootstrap: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Bootstrap"><path d="${siBootstrap.path}"/></svg>`,
  'Windows Forms': `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Windows Forms"><path d="${WINDOWS_ICON_PATH}"/></svg>`,
  '.NET': `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label=".NET"><path d="${siDotnet.path}"/></svg>`,
  'NetApp': `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="NetApp"><path d="${siNetapp.path}"/></svg>`,
  };