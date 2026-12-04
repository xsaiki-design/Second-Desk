// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are set by the deploy workflow (see README).
// Locally both default to serving from the root.
export default defineConfig({
  // On Vercel, fall back to the project's production domain so canonical and
  // sharing links don't point at localhost.
  site:
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:4321'),
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  output: 'static',
  build: { format: 'directory' },
});
