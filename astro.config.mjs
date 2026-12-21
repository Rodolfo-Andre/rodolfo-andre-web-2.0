import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// URL pública del sitio. Los hostings habituales la exponen en el build:
// Vercel (VERCEL_PROJECT_PRODUCTION_URL / VERCEL_URL), Cloudflare Pages
// (CF_PAGES_URL) y Netlify (URL / DEPLOY_PRIME_URL). SITE_URL sigue siendo
// el override para otros proveedores; en local se usa localhost.
function publicUrl(value) {
  if (!value) return undefined;

  try {
    const url = new URL(/^https?:\/\//.test(value) ? value : `https://${value}`);
    return url.origin;
  } catch {
    return undefined;
  }
}

const site =
  publicUrl(process.env.SITE_URL) ??
  publicUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  publicUrl(process.env.VERCEL_URL) ??
  publicUrl(process.env.CF_PAGES_URL) ??
  publicUrl(process.env.URL) ??
  publicUrl(process.env.DEPLOY_PRIME_URL) ??
  'http://localhost:4321';

export default defineConfig({
  site,
  redirects: {
    '/': { status: 301, destination: '/esp/' },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      // Claves = segmento de la URL (/esp/, /eng/); valores = código de idioma.
      i18n: {
        defaultLocale: 'esp',
        locales: { esp: 'es', eng: 'en' },
      },
    }),
  ],
});
