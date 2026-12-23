import type { APIRoute } from 'astro';
import { featured } from '../data/projects';

const paths = ['/', ...featured.map((p) => p.page), '/focus-guard/', '/quiet-hunter/', '/attention-loss/'];

export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths
      .map((p) => `<url><loc>${new URL(p, site)}</loc></url>`)
      .join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
