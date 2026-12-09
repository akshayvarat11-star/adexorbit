# Implementation notes

## Audit

- **Keep:** Angular 21 standalone application, existing AdExOrbit logo/icon assets, shared orbit graphic, and the HTTP-based contact service pattern.
- **Change:** Replace the agency-style copy, routes, navigation, global styles and contact form with the three routes and product-stage messaging in `src/.agent/ADEXORBIT-WEBSITE-SPEC.md`.
- **Remove:** Legacy Services, About, Portfolio and standalone Contact pages, along with components/data used only by those pages.

## Assumptions and outstanding items

- `https://adexorbit.com` is used as the current canonical base because it appears in the existing site content; confirm the production domain before publishing. Update `siteUrl`, robots and sitemap when confirmed.
- Contact submissions are sent as JSON to `POST /api/contact`. The configurable endpoint is in `src/environments/environment.ts`. Expected body: `name`, `email`, `company`, `role`, `topic`, `message`, `consent`, `sourcePage`, and ISO-8601 `submittedAt`. The endpoint must validate consent and the honeypot server-side; it is not configured in this repository yet.
- This project is client-rendered and has no Angular SSR/prerender setup. Page titles, metadata and canonical URLs are updated at runtime. SSR/prerender remains a deployment improvement.
- TODO: Create dedicated Privacy Policy, Terms of Use and Cookie Policy pages if standalone legal routes are needed; supplied legal content currently appears in centered footer dialogs. Verified social profiles and business details are not present; JSON-LD intentionally excludes unconfirmed facts.
- The social preview is supplied as SVG. Confirm platform support or export a 1200×630 PNG if required by the production sharing stack.
- No analytics, tracking scripts, customer logos, metrics or product availability claims have been added.
