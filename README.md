# Cyloo website

Use Node.js 22 or newer and npm. Run `npm ci` then `npm run dev`.
For production use `npm run lint`, `npm run build`, then `npm test` with Google Chrome installed. Playwright starts the production server on port 3187. Run `npm start` for normal hosting.

## Content and launch

Product data lives in `lib/products.js`. Copy `.env.example` to `.env.local` and enter approved public HTTPS demo URLs before building. Empty or invalid values keep the sales email fallback. The tests check CTA targets without opening third-party demos.

Official primary and reverse logos live in `public/brand`. The primary symbol provides the site icon. See [PRODUCT_ASSETS.md](PRODUCT_ASSETS.md) for replacing illustrative previews with approved screenshots. The homepage illustration depicts the Cognitive Loop. Confirm product copy, Starline details and the E-Invoicing disclosure with Cyloo before launch.
