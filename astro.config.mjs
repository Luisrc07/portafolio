// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // 1. Tu URL base de GitHub (tu usuario + github.io)
  site: 'https://Luisrc07.github.io',

  // 2. La carpeta del proyecto (¡OJO AQUÍ!)
  // - Si tu repositorio se llama "portafolio", pon: '/portafolio'
  // - Si tu repositorio se llama IGUAL que tu usuario (Luisrc07.github.io), BORRA esta línea.
  base: '/portafolio', 

  vite: {
    plugins: [tailwindcss()]
  }
});