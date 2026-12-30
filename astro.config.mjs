import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gabriansaldo.com',
  redirects: {
    '/work/investi': '/',
    '/work/explicit-agent': '/',
    '/work/openmodel': '/',
    '/work/motorola-edge-ai': '/',
  },
});
