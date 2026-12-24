import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Vercel expone el dominio de producción al compilar; en local usamos localhost.
const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: dominio ? `https://${dominio}` : 'http://localhost:4321',
  redirects: { '/': '/es' },
  // Descarga la página siguiente cuando el enlace aparece, para que la transición no espere a la red.
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  vite: { plugins: [tailwindcss()] },
});
