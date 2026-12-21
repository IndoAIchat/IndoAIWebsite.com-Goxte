# Project memory

## Product intent & audience

- GoxNepAI is a production web app (Vite + React) offering AI features: chat, coding assistance, image generation, web search, image understanding, voice, thinking mode, chat history management, accounts, subscription, referral program, and an admin area. AI Video Generation is explicitly "Coming Soon".
- Audience: general users of an AI assistant web app; Android app announced but not launched (no Play Store listing yet — site copy states this).
- Site is a 29-page marketing + product site deployed on Netlify with a GitHub-connected workflow.

## Brand personality & voice

- Honest, transparent, single-creator brand (one human creator, 3–4 AI assistants); no invented company, team, or credentials.
- Voice: factual and modest; copy explicitly says what the product is not and what is not yet available.

## Visual design & UX direction

- Mobile-responsive throughout; standard SEO patterns: unique per-page titles/descriptions, canonical URLs, Open Graph/Twitter tags, structured data (WebSite, Organization, FAQPage, HowTo).
- `Seo` component is imported as a named export across ~15 pages.
- Site-wide domain configured in a single config file for easy custom-domain swap.

## Decisions, constraints & rationale

- Strict accuracy policy: no fake statistics, unsupported claims, fake APK/download buttons, or unavailable features. Previously removed: 104,850+ download counter, "4.9 Rating (33K+ Reviews)" badge, fake APK button, browser-app claims, fake 4.9-star schema markup. No old brand name leakage.
- Legal pages (Privacy, Terms, Disclaimer) use clearly marked `[PLACEHOLDER]` fields instead of invented legal text.
- Contact form writes length-validated messages to the database (insert-only for visitors); messages readable only server-side by the owner. Database migration completed.
- Verification workflow preferred over rebuilding: fix only genuine issues; preserve existing design, GitHub connection, Netlify deployment, and current URL. Publish only after verification.
- Known build pitfalls resolved: Seo component export style, Card title types, router exposing `pathname`, unused imports; large file writes can truncate content (Terms page was restored).

## Open questions & assumptions

- Pending owner input: "last updated" dates on legal pages, refund policy, governing law/jurisdiction.
- FAQ answer and Coming Soon page warn that no Play Store page exists yet — keep until Android launch day, then update.
- Custom domain not yet set; domain currently lives in the single config file.
- No invented prices on Subscription page — actual plan pricing details still not supplied.