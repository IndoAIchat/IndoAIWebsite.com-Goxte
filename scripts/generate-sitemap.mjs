/*
Regenerates public/sitemap.xml from the route list and the centralized
site domain (src/config/site.ts). Run with: node scripts/generate-sitemap.mjs
Netlify can run this as the build command prefix if desired; the checked-in
sitemap is already current.
*/
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const siteSource = readFileSync(resolve(process.cwd(), 'src/config/site.ts'), 'utf8');
const siteUrl = siteSource.match(/SITE_URL\s*=\s*'([^']+)'/)?.[1];
if (!siteUrl) throw new Error('SITE_URL not found in src/config/site.ts');

const routesSource = readFileSync(resolve(process.cwd(), 'src/routes.tsx'), 'utf8');
const paths = [...routesSource.matchAll(/path: '([^']+)'/g)].map((m) => m[1]);
if (!paths.length) throw new Error('No routes found in src/routes.tsx');

const featureSlugs = [
  'ai-chat-assistant',
  'ai-coding-assistance',
  'ai-image-generation',
  'ai-web-search',
  'ai-image-understanding',
  'voice-input-and-responses',
  'thinking-mode',
  'chat-history-and-management',
  'new-rename-pin-delete-chat',
  'share-copy-download',
  'login-and-user-accounts',
  'subscription-information',
  'referral-program',
  'admin-panel',
  'ai-video-generation',
];

const urls = [...paths, ...featureSlugs.map((slug) => `/features/${slug}`)];
const today = new Date().toISOString().slice(0, 10);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((p) => {
    const loc = p === '/' ? `${siteUrl}/` : `${siteUrl}${p}`;
    const priority = p === '/' ? '1.0' : p === '/features' ? '0.9' : '0.7';
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

writeFileSync(resolve(process.cwd(), 'public/sitemap.xml'), xml);
console.log(`Wrote public/sitemap.xml with ${urls.length} URLs for ${siteUrl}`);
