import { defineConfig } from 'astro/config';

export default defineConfig({
  // Domaine définitif (à acheter) ; sert aux balises canoniques, Open Graph et au sitemap.
  site: process.env.SITE_URL || 'https://nextontheweb.fr',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  scopedStyleStrategy: 'where',
});
