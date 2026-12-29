# Cyloo website

Use Node.js 22 or newer and npm. Run `npm ci` then `npm run dev`.
For production use `npm run lint`, `npm run build`, then `npm test` with Google Chrome installed. Playwright starts the production server on port 3187. Run `npm start` for normal hosting.

## Content and launch

Product data lives in `lib/products.ts`. Copy `.env.example` to `.env.local` and enter approved public HTTPS demo URLs before building. Empty or invalid values keep the sales email fallback. The tests check CTA targets without opening third-party demos.

Official primary and reverse logos live in `public/brand`. The primary symbol provides the site icon. See [PRODUCT_ASSETS.md](PRODUCT_ASSETS.md) for replacing illustrative previews with approved screenshots. The homepage illustration depicts the Cognitive Loop. Confirm product copy, Starline details and the E-Invoicing disclosure with Cyloo before launch.

The enquiry dialog validates and prepares a mailto link locally. Visitors send it in their mail app. The product dialog does not store messages. The public canonical origin is set in `lib/seo.tsx`. Vercel preview builds use noindex.

### Contact delivery

Product enquiry dialogs still prepare email locally. The /contact form also prepares a local email draft unless both RESEND_API_KEY and CYLOO_CONTACT_FROM are configured on the server before building. Use a verified sender for CYLOO_CONTACT_FROM and redeploy. The server action sends plain text to the general mailbox in lib/contact.ts and reports provider acceptance only. Its honeypot and per-instance burst limit supplement infrastructure protection. Use a Vercel firewall rule for distributed rate limiting if required.
