import {
  siPostgresql,
  siMysql,
  siAstro,
  siDotnet,
  siJavascript,
  siTypescript,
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
  siFastapi,
  siDocker,
  siCloudflare,
  siNx,
  siStorybook,
  siMui,
  siPayloadcms,
  siNestjs,
  siPrisma,
  siExpo,
  siAnthropic,
  siClaude,
  siClaudecode,
  siGooglegemini,
} from 'simple-icons';

// Clean geometric mark for ChatGPT / OpenAI
const CHATGPT_ICON_PATH =
  'M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365 2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z';

// Minimal orbital/spark mark for Antigravity
const ANTIGRAVITY_ICON_PATH =
  'M12 2L4.2 20.4c-.3.7.4 1.4 1.1 1l6.7-3.4 6.7 3.4c.7.4 1.4-.3 1.1-1L12 2zm0 5.4 3.8 9.2-3.8-1.9-3.8 1.9L12 7.4z';

// Clean geometric marks for AWS cloud services (S3, Lightsail, SES)
const AWS_S3_ICON_PATH =
  'M12 2 3 6.5v11L12 22l9-4.5v-11L12 2zm0 2.2 6.8 3.4L12 11 5.2 7.6 12 4.2zM5 9.6l6 3v7.1l-6-3V9.6zm8 10.1v-7.1l6-3v7.1l-6 3z';

const AWS_LIGHTSAIL_ICON_PATH =
  'M12 2 5 14h6v8l8-12h-6V2z';

const AWS_SES_ICON_PATH =
  'M3 5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H3zm0 2.3 9 5.7 9-5.7V17H3V7.3zm1.6-.3h14.8L12 11.7 4.6 7z';

// Material Design Icons (Apache 2.0) path for a neutral C# badge
const CSHARP_ICON_PATH =
  'M5,3A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3H5M11.63,7C13.5,7 14.83,8.06 15.1,9.65H13.6C13.35,8.84 12.67,8.5 11.66,8.5C10.5,8.5 9.75,9.3 9.75,10.75C9.75,12.2 10.5,13 11.66,13C12.67,13 13.35,12.66 13.6,11.85H15.1C14.83,13.45 13.5,14.5 11.63,14.5C9.47,14.5 8,13 8,10.75C8,8.5 9.47,7 11.63,7M16.83,7.16H18.08L17.64,9.13H18.84L19.28,7.16H20.53L20.09,9.13H21.25L21,10.28H19.8L19.38,12.13H20.58L20.33,13.28H19.13L18.69,15.25H17.44L17.88,13.28H16.68L16.24,15.25H14.99L15.43,13.28H14.2L14.5,12.13H15.73L16.15,10.28H14.95L15.2,9.13H16.43L16.83,7.16Z';

// Windows logo path (from Simple Icons v9) for Windows Forms badge
const WINDOWS_ICON_PATH =
  'M0 3.449 9.651 2.14v9.52H0Zm11.379-1.54L23.65.002v11.34H11.38Zm-11.38 12.64h9.65v9.522l-9.65-1.308Zm11.379.883H23.65V24L11.38 22.69Z';

const brandSvg = (path: string, label: string, lightHex: string, darkHex?: string) =>
  `<svg viewBox="0 0 24 24" fill="currentColor" class="tech-brand-icon w-full h-full" style="--brand-light:${lightHex};--brand-dark:${darkHex ?? lightHex};" aria-label="${label}"><path d="${path}"/></svg>`;

const siSvg = (icon: { path: string; hex: string }, label: string, darkHex?: string) =>
  brandSvg(icon.path, label, `#${icon.hex}`, darkHex);

export const TECH_ICONS: Record<string, string> = {
  // Bases de datos
  PostgreSQL: siSvg(siPostgresql, 'PostgreSQL', '#60A5FA'),
  MySQL: siSvg(siMysql, 'MySQL', '#60A5FA'),
  Prisma: siSvg(siPrisma, 'Prisma', '#FFFFFF'),

  // Frontend & Mobile
  Astro: siSvg(siAstro, 'Astro'),
  'Next.js': siSvg(siNextdotjs, 'Next.js', '#FFFFFF'),
  React: siSvg(siReact, 'React'),
  'React Native': siSvg(siReact, 'React Native'),
  Expo: siSvg(siExpo, 'Expo', '#FFFFFF'),
  TypeScript: siSvg(siTypescript, 'TypeScript'),
  JavaScript: siSvg(siJavascript, 'JavaScript'),
  Tailwind: siSvg(siTailwindcss, 'Tailwind CSS'),
  Angular: siSvg(siAngular, 'Angular'),
  'Vue.js': siSvg(siVuedotjs, 'Vue.js'),
  MUI: siSvg(siMui, 'Material UI'),
  Storybook: siSvg(siStorybook, 'Storybook'),
  Bootstrap: siSvg(siBootstrap, 'Bootstrap'),
  HTML5: siSvg(siHtml5, 'HTML5'),
  CSS: siSvg(siCss, 'CSS'),

  // Backend, CMS & Cloud
  FastAPI: siSvg(siFastapi, 'FastAPI'),
  Django: siSvg(siDjango, 'Django', '#44B78B'),
  Python: siSvg(siPython, 'Python', '#60A5FA'),
  NestJS: siSvg(siNestjs, 'NestJS'),
  Laravel: siSvg(siLaravel, 'Laravel'),
  PHP: siSvg(siPhp, 'PHP', '#A5B4FC'),
  'Node.js': siSvg(siNodedotjs, 'Node.js'),
  Express: siSvg(siExpress, 'Express', '#FFFFFF'),
  'Payload CMS': siSvg(siPayloadcms, 'Payload CMS', '#FFFFFF'),
  Nx: siSvg(siNx, 'Nx', '#FFFFFF'),
  Docker: siSvg(siDocker, 'Docker'),
  Cloudflare: siSvg(siCloudflare, 'Cloudflare'),
  'AWS S3': brandSvg(AWS_S3_ICON_PATH, 'AWS S3', '#E05243', '#F87171'),
  'AWS Lightsail': brandSvg(AWS_LIGHTSAIL_ICON_PATH, 'AWS Lightsail', '#D97706', '#FBBF24'),
  'AWS SES': brandSvg(AWS_SES_ICON_PATH, 'AWS SES', '#C2410C', '#FB923C'),
  Stripe: siSvg(siStripe, 'Stripe'),
  'Sanity CMS': siSvg(siSanity, 'Sanity'),

  // IA & Herramientas Agénticas
  Anthropic: siSvg(siAnthropic, 'Anthropic', '#FFFFFF'),
  Claude: siSvg(siClaude, 'Claude', '#E08B6B'),
  'Claude Code': siSvg(siClaudecode, 'Claude Code', '#E08B6B'),
  Antigravity: brandSvg(ANTIGRAVITY_ICON_PATH, 'Antigravity', '#2563EB', '#60A5FA'),
  ChatGPT: brandSvg(CHATGPT_ICON_PATH, 'ChatGPT', '#10A37F', '#34D399'),
  Gemini: siSvg(siGooglegemini, 'Gemini', '#8AB4F8'),

  // Desktop / Otros
  'C#': brandSvg(CSHARP_ICON_PATH, 'C#', '#239120', '#4ADE80'),
  '.NET': siSvg(siDotnet, '.NET', '#A78BFA'),
  'Windows Forms': brandSvg(WINDOWS_ICON_PATH, 'Windows Forms', '#0078D6', '#38BDF8'),
  NetApp: siSvg(siNetapp, 'NetApp'),
};
