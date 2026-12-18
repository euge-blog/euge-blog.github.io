import type { APIRoute } from 'astro';
import { getPosts, postUrl } from '../lib/posts';
import { xmlEscape } from '../lib/site';

export const GET: APIRoute = async ({ site, url }) => {
  const paths = ['/', '/about/', ...(await getPosts()).map(postUrl)];
  const entries = paths.map((path) => `  <url><loc>${xmlEscape(new URL(path, site ?? url).href)}</loc></url>`);

  return new Response(`<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
