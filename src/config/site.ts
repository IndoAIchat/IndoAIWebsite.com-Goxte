/**
 * Centralized site configuration.
 *
 * To move GoxNepAI to a custom domain later, change SITE_URL here and in
 * public/_redirects's X-Frame / canonical hints — no other edits needed.
 * Every canonical URL, sitemap entry and structured-data URL is derived
 * from SITE_URL at build time.
 */

/** The live production origin. Update this single value when a custom
 *  domain is connected; the current Netlify domain keeps working until then. */
export const SITE_URL = 'https://goxnepai.netlify.app';

export const SITE_NAME = 'GoxNepAI';

export const SITE_TAGLINE = 'AI Assistant for Chat, Code, Images and Search';

export const SITE_DESCRIPTION =
  'GoxNepAI is an AI assistant web app for chat, coding help, image generation and understanding, web search, and voice — with chat history, subscriptions, referrals and more.';

/** Build an absolute URL from a path, anchored to the configured origin. */
export function absoluteUrl(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean === '/' ? '' : clean}`.replace(/\/+$/, '') || SITE_URL;
}

export function canonicalFor(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return clean === '/' ? `${SITE_URL}/` : `${SITE_URL}${clean.replace(/\/+$/, '')}`;
}
