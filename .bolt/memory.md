# Project memory

## Product intent & audience

- GoxNepAI is a production web app (Vite + React) offering AI features: chat, coding assistance, image generation, web search, image understanding, voice, thinking mode, chat history management, accounts, subscription, referral program, and an admin area. AI Video Generation is explicitly "Coming Soon".
- Audience: general users of an AI assistant web app; Android app announced but not launched (site copy states no Play Store listing yet).
- 29-page marketing + product site deployed on Netlify with GitHub-connected workflow.

## Brand personality & voice

- Honest, transparent, single-creator brand (one human creator, 3–4 AI assistants); no invented company, team, or credentials.
- Voice: factual and modest; copy states what the product is not and what is not yet available.

## Visual design & UX direction

- Mobile-responsive throughout; standard SEO patterns: unique per-page titles/descriptions, canonical URLs, Open Graph/Twitter tags, structured data (WebSite, Organization, FAQPage, HowTo). `Seo` component is a named export used across ~15 pages.
- Mobile fixes applied: decorative background glows (fixed 400–600px widths) are clipped to prevent horizontal scroll; full-screen menu locks background scroll, scrolls internally with adaptive padding on small screens; announcement banner gradient corrected for light/dark themes.
- Site-wide domain configured in a single central config file; all structured-data URLs now derive from it (no hardcoded domains in pages).

## Decisions, constraints & rationale

- Strict accuracy policy: no fake statistics, unsupported claims, fake APK/download buttons, or unavailable features. Removed previously: download counter, ratings badge, fake APK button, browser-app claims, star schema. No old brand name leakage. Audited again for outdated claims (Ultra Privacy Guard, ad blocker, malware protection, custom AI modes, Android downloads) — none remain; only legitimate "use in your browser" phrasing.
- Legal pages use clearly marked `[PLACEHOLDER]` fields instead of invented legal text.
- Contact form writes length-validated messages to the database (insert-only for visitors); messages readable only server-side by the owner.
- Workflow preference: fix only genuine issues; preserve existing design, GitHub connection, Netlify deployment, and current URL. Do not expose AI providers or payment providers.
- Known build pitfalls resolved: Seo component export style, Card title types, router exposing `pathname`, unused imports; large file writes can truncate content (Terms page was restored once).
- Production build passes cleanly; bundle-size warning is cosmetic only.

## Open questions & assumptions

- Pending owner input: "last updated" dates on legal pages, refund policy, governing law/jurisdiction.
- FAQ answer and Coming Soon page warn that no Play Store page exists yet — keep until Android launch day, then update.
- Custom domain not yet set; central config makes swap a one-file change.
- No invented prices on Subscription page — actual plan pricing details still not supplied.