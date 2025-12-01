// astro.config.mjs
// @ts-check
import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import tailwindcss from '@tailwindcss/vite';

/**
 * Config Astro + Netlify (Edge) + Tailwind v4 plugin
 * - Ejecuta middleware en Edge
 * - Mantiene tus plugins Vite (Tailwind)
 * - Sin trailing slash (rutas limpias /es /en /directores/..)
 */
export default defineConfig({
  site: 'https://xcompleto.com',       // <-- ajusta {dominio}
  output: 'server',                     // necesario para middleware/SSR
  adapter: netlify({ edge: true }),     // ejecuta src/middleware.ts en Edge
  trailingSlash: 'never',
  compressHTML: true,

  vite: {
    plugins: [tailwindcss()],
  },
});
