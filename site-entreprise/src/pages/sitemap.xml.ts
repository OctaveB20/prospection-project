import type { APIRoute } from 'astro';
import { METIERS } from '../data/site';

const PAGES = ['/', '/tarifs', '/exemples', '/contact', ...METIERS.map((m) => `/${m.slug}`)];

export const GET: APIRoute = ({ site }) => {
  const urls = PAGES.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
