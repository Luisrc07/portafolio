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
  siPhpmyadmin,
} from 'simple-icons/icons';

export const TECH_ICONS: Record<string, string> = {
  // Basados en Simple Icons (oficiales o ampliamente aceptados)

  // Bases de datos
  PostgreSQL: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="PostgreSQL"><path d="${siPostgresql.path}"/></svg>`,
  MySQL: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="MySQL"><path d="${siMysql.path}"/></svg>`,

  // Frameworks / Librerías
  Astro: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="Astro"><path d="${siAstro.path}"/></svg>`,
  'C#': `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="C# (.NET)"><path d="${siDotnet.path}"/></svg>`,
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
  phpMyAdmin: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-label="phpMyAdmin"><path d="${siPhpmyadmin.path}"/></svg>`,
};