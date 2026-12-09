# ADEXORBIT WEBSITE: BUILD SPECIFICATION

> **Audience:** coding agent working inside the existing AdExOrbit Angular 21 project.
> **Source of truth for copy:** `AdExOrbit_Website_Content_Strategy.docx` (December 2026). All copy in this file is taken from it. Use it verbatim unless this spec says otherwise.
> **Goal:** reshape the existing project into the structure below. Do not start a new project. Audit what exists, reuse what fits, remove what does not.

---

## 0. HOW TO USE THIS SPEC

1. Read the whole file before changing code.
2. Audit the existing project first (routes, components, styles, assets). Write a short list of what you keep, change and delete, then proceed.
3. Build in the order given in **Section 17 (Implementation Order)**.
4. Finish by running the **Acceptance Checklist (Section 18)**.
5. If something is ambiguous, pick the simplest option that matches this spec and note the assumption in a `NOTES.md`. Do not invent product claims (see Section 3).

---

## 1. PROJECT SUMMARY

| Item | Value |
|---|---|
| Company | AdExOrbit (written **AdExOrbit** in body copy; logo wordmark may use the existing brand styling) |
| Type | Marketing website for a programmatic advertising technology startup |
| Framework | Existing Angular 21 project (standalone components, signals, new control flow) |
| Rendering | SSR or prerender strongly preferred for SEO (see Section 12) |
| Theme | **Black and white, glassmorphism** |
| Tone | Confident, technology-led, startup-style, never exaggerated |
| Tagline | **From Creative Ideas to Global Advertising.** |
| Supporting line | One connected ecosystem. Every advertising possibility. |
| Primary CTA | Discuss Your Campaign |
| Secondary CTA | Explore the Platform |

### Product stage (drives all copy)

- **Live today:** in-house ad exchange connecting DSP and SSP partners.
- **In development:** Dynamic Creative Engine; integrated email campaign (Emailer) workflow.
- **Roadmap / future:** AI-assisted creative generation, creative for every screen, mobile-first creative app, broader connected advertising ecosystem.

---

## 2. SITE STRUCTURE AND ROUTES

| Route | Type | Content |
|---|---|---|
| `/` | Single-page landing | Hero, Intro, Platform (`#platform`), How it works, Why AdExOrbit, Audiences, About (`#about`), Closing CTA, Contact (`#contact`) |
| `/creative-engine` | Separate page | Creative Engine product overview |
| `/future` | Separate page | "What's Next" roadmap |
| `**` | Wildcard | Simple 404 page in the same theme, with a link back home |

**Contact is not a route.** It is a section on the home page. Header CTA and every "contact" CTA must navigate to `/#contact` and scroll smoothly (works from any route).

### Navigation (header and footer)

`Home | About | Platform | Creative Engine | What's Next | Contact`

| Label | Target |
|---|---|
| Home | `/` |
| About | `/#about` |
| Platform | `/#platform` |
| Creative Engine | `/creative-engine` |
| What's Next | `/future` |
| Contact | `/#contact` |

Footer content groups:
- **Platform:** Ad Exchange (`/#platform`), Creative Engine (`/creative-engine`), Email Campaign Roadmap (`/future`), How It Works (`/#how-it-works`).
- **Company:** About AdExOrbit (`/#about`), Who We Build For (`/#audiences`), What's Next (`/future`) and Contact (`/#contact`).
- **Legal:** Privacy Policy, Terms of Use and Cookie Policy show concise tooltips on hover/focus and open centered dialogs on activation. Cookie Policy uses the cookie information from the Privacy Policy. This is the final footer column.
- Include a short ecosystem summary, a contact CTA, `support@adexorbit.com` and a back-to-top link. Do not show status badges or operational-status copy in the footer.

Router config requirements:
- `anchorScrolling: 'enabled'`, `scrollPositionRestoration: 'enabled'`, and a scroll offset equal to the fixed header height.
- Routes lazy-loaded with `loadComponent` for `/creative-engine` and `/future`.
- Each route sets `title` and `data` for SEO (Section 12).

---

## 3. CONTENT RULES (NON-NEGOTIABLE)

These come from the strategy document's accuracy checklist. Violating them is a defect.

1. Describe the exchange as **active** and as connecting **DSP and SSP partners**.
2. Do **not** state that RTB is live. Do not add RTB claims beyond the copy given here.
3. Creative Engine and email campaign features must be clearly described as in development. On the homepage, communicate status in the card copy without status pills; dedicated feature and roadmap pages may use the `StatusBadge` component (Section 9).
4. Never imply AI generation, automated device adaptation, bulk email delivery or global publisher distribution is currently available.
5. Do not promise delivery to every publisher or global inventory access. It is an ambition, subject to integrations and availability.
6. Do **not** invent customer logos, statistics, reach numbers, publisher names, performance guarantees or testimonials. No fake counters.
7. Roadmap page must carry the status note: *"The capabilities on this page describe our product roadmap and are not represented as currently launched services."*
8. Brand voice: active verbs (connect, create, activate, distribute, reach, build, optimize); clear for business owners, credible for ad-tech professionals; transparent about live vs. in development.

---

## 4. DESIGN SYSTEM: BLACK / WHITE GLASSMORPHISM

### 4.1 Principles

- Page background is near-black with subtle depth (soft radial gradients and a faint grid or orbit lines).
- Surfaces are translucent frosted-glass panels with a thin light border.
- Typography is white and grey on black. White is the single accent. No colour accent except functional states (error, success) in muted tones.
- Orbit motif: thin concentric circles and a small orbiting dot, used decoratively (`alt=""` / `aria-hidden="true"`).
- Generous whitespace, large confident headlines, restrained motion.

### 4.2 Design tokens (put in `src/styles/_tokens.scss` or global CSS custom properties)

```css
:root {
  /* colour */
  --bg-0: #000000;
  --bg-1: #0a0a0a;
  --bg-2: #111111;
  --text-0: #ffffff;
  --text-1: rgba(255, 255, 255, 0.78);
  --text-2: rgba(255, 255, 255, 0.55);
  --line: rgba(255, 255, 255, 0.14);
  --line-strong: rgba(255, 255, 255, 0.28);

  /* glass */
  --glass-bg: rgba(255, 255, 255, 0.06);
  --glass-bg-hover: rgba(255, 255, 255, 0.10);
  --glass-border: rgba(255, 255, 255, 0.16);
  --glass-blur: 18px;
  --glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.45);
  --glass-highlight: inset 0 1px 0 rgba(255, 255, 255, 0.18);

  /* inverted (white) surfaces for primary buttons */
  --solid-bg: #ffffff;
  --solid-text: #000000;

  /* state */
  --ok: #8fd19e;
  --err: #ff8a8a;

  /* radius, spacing, layout */
  --r-sm: 10px;
  --r-md: 16px;
  --r-lg: 24px;
  --r-pill: 999px;
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 72px; --space-9: 112px;
  --container: 1200px;
  --header-h: 72px;
}
```

### 4.3 Glass panel mixin / utility class `.glass`

```css
.glass {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: var(--r-md);
  backdrop-filter: blur(var(--glass-blur)) saturate(140%);
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(140%);
  box-shadow: var(--glass-shadow), var(--glass-highlight);
}
.glass:hover { background: var(--glass-bg-hover); }

/* fallback when backdrop-filter is unsupported */
@supports not (backdrop-filter: blur(1px)) {
  .glass { background: rgba(20, 20, 20, 0.9); }
}
```

### 4.4 Typography

- One sans-serif family for body and headings (e.g. Inter, Manrope or Sora; self-host the font, `font-display: swap`). Provide a system-font fallback stack.
- Scale (fluid with `clamp`): H1 `clamp(2.4rem, 5vw, 4.5rem)`, H2 `clamp(1.8rem, 3.2vw, 2.8rem)`, H3 `1.25rem`, body `1rem/1.65`, eyebrow `0.78rem`, uppercase, letter-spacing `0.18em`, colour `--text-2`.
- Max line length for paragraphs about 65 to 70 characters.

### 4.5 Buttons

| Variant | Style |
|---|---|
| Primary | White background, black text, pill radius, subtle hover lift |
| Secondary | Glass background, white text, 1px border `--glass-border` |
| Text link | White, underline on hover, arrow icon |

All buttons: minimum 44px tap height, visible `:focus-visible` outline (2px white, 3px offset).

### 4.6 Motion

- Scroll-reveal (fade up, 16px, 500ms) via `IntersectionObserver` directive; respect `prefers-reduced-motion: reduce` (disable all animation).
- Slow orbit rotation on hero graphic (CSS only, `transform`, 40s linear infinite).
- No heavy animation libraries.

### 4.7 Responsive breakpoints

`sm 640px | md 900px | lg 1200px`. Mobile-first. Grids collapse to a single column under `md`. Header collapses to a hamburger menu under `md`.

---

## 5. PROJECT STRUCTURE (TARGET)

Adapt to the existing layout. This is the intended shape.

```
src/
  app/
    app.ts / app.html / app.scss          # shell: header, router-outlet, footer
    app.routes.ts
    app.config.ts
    core/
      seo.service.ts                      # title, meta, canonical, OG, JSON-LD
      site.config.ts                      # constants: site name, URL, nav, CTAs
    shared/
      ui/
        button/                           # primary / secondary / link
        status-badge/                     # "Live" | "In development" | "Roadmap"
        glass-card/
        section/                          # section wrapper with eyebrow, h2, intro
        orbit-graphic/                    # decorative SVG
        cta-band/
      directives/
        reveal.directive.ts               # scroll reveal
      layout/
        header/
        footer/
    pages/
      home/
        home.ts
        sections/
          hero/ intro/ platform/ how-it-works/ why/ audiences/ about/ closing-cta/ contact/
      creative-engine/
      future/
      not-found/
  assets/
    og/adexorbit-og.png                   # 1200x630 social image
    icons/ favicon, apple-touch-icon
  styles/
    _tokens.scss  _glass.scss  _typography.scss  _utilities.scss
public/
  robots.txt  sitemap.xml
```

Rules:
- Standalone components only, `ChangeDetectionStrategy.OnPush`, signals for local state, built-in control flow (`@if`, `@for`).
- Copy lives in typed constants (e.g. `home.content.ts`) so text is editable without touching templates.
- Delete any leftover pages, routes, components or assets from the old structure that are not listed here.

---

## 6. GLOBAL LAYOUT

### 6.1 Header (fixed, glass)

- Left: AdExOrbit wordmark/logo linking to `/`.
- Centre/right: nav links (Section 2).
- Right: primary CTA button **Discuss Your Campaign** → `/#contact`.
- On scroll > 8px: increase blur/opacity of glass background.
- Active link state follows the current route; on the home page, highlight the in-view section (optional, `IntersectionObserver`).
- Mobile: hamburger opens a full-height glass drawer; trap focus, close on `Esc` and on navigation; `aria-expanded` and `aria-controls` set correctly.
- Include a "Skip to content" link as the first focusable element.

### 6.2 Footer

```
AdExOrbit wordmark
Curious about technology or AdTech? Have an idea, need a service, or want to discuss programmatic advertising?
Talk to our team | support@adexorbit.com

Platform | Company | Legal

© 2026 AdExOrbit. All rights reserved. | Back to top
```

- Privacy Policy, Terms of Use and Cookie Policy display their content in centered, scrollable dialogs. Hover/focus previews are concise tooltips; Cookie Policy reuses the supplied cookie information from the Privacy Policy.

### 6.3 Cookie consent

- Show a fixed, responsive bottom banner on the first visit with the message and actions `Necessary Only` and `Accept All`.
- Persist the required/analytics/advertising choices in localStorage. Necessary-only consent keeps both optional categories disabled; Accept All enables them.
- Do not load analytics or advertising scripts unless the saved preference allows that category. No such third-party scripts currently exist.
- The Privacy Policy mention remains plain text until a policy page is available.
- Use `new Date().getFullYear()` only if the owner wants it dynamic; default to the fixed text above.

---

## 7. HOME PAGE (`/`)

**SEO**

| Field | Value |
|---|---|
| Title | `AdExOrbit │ Programmatic Advertising & Ad Exchange Solutions` |
| Meta description | `Discover AdExOrbit, a programmatic advertising technology company connecting DSP and SSP partners and building an integrated ecosystem for creative production and campaign distribution.` |
| Canonical | `/` |
| Keywords (guidance only) | programmatic advertising, ad exchange, DSP, SSP, digital advertising platform, advertising technology |

Section order: Hero → Intro → Platform → How it works → Why AdExOrbit → Audiences → About → Closing CTA → Contact.
Every section has a stable `id` for anchors: `hero`, `intro`, `platform`, `how-it-works`, `why`, `audiences`, `about`, `cta`, `contact`.

### 7.1 Hero (`#hero`)

- Eyebrow: `THE NEXT ORBIT OF DIGITAL ADVERTISING`
- **H1:** `From Creative Ideas to Global` followed by a typing rotation through `Possibilities.`, `Innovations.`, `Connections.`, `Experiences.`, `Solutions.`, `Impact.`, and `Growth.`
- Body: "Your next big idea deserves more than a place on the drawing board. AdExOrbit is building a connected programmatic advertising ecosystem that brings advertising technology, creative workflows and campaign distribution closer together."
- Primary CTA: `Talk to Our Team` → `/#contact`
- Secondary CTA: `Explore Our Ecosystem` → `/#platform`
- Visual: `OrbitGraphic` (decorative SVG: concentric orbits, small orbiting nodes). Fixed labels place *Advertisers* and *DSP* on the right, *SSP* and *Publishers* on the left, and a softly glowing circular *Exchange* badge at the center.

### 7.2 Intro (`#intro`)

- **H2:** `Advertising should move as one connected journey.`
- P1: "Digital advertising often involves separate tools, partners and processes for media access, creative production and campaign execution. AdExOrbit is working to bring these pieces into a more connected experience."
- P2: "We are building an ecosystem around programmatic advertising—starting with an in-house exchange that connects DSP and SSP partners, and expanding toward creative and campaign tools designed to help businesses take an idea closer to its audience."

### 7.3 Platform (`#platform`)

- **H2:** `A connected foundation for programmatic advertising`
- Lead: "At the centre of AdExOrbit is our in-house advertising exchange, designed to connect demand-side and supply-side partners within the programmatic ecosystem. It provides the foundation for a more integrated approach to digital ad distribution."
- Three `GlassCard`s:

| Card | Status treatment | Text |
|---|---|---|
| In-house Ad Exchange | No badge; active status is stated in the copy | "A central connection point for DSP and SSP partners. Our exchange is the active foundation of the AdExOrbit ecosystem, bringing demand and publisher-side supply into a connected advertising environment." |
| Dynamic Creative Engine | No badge; development status is stated in the copy | "We are developing a creative workflow that aims to help advertisers shape campaign assets for different digital placements. The planned experience includes selecting a destination such as mobile or web, choosing a format such as a banner, carousel or popup, and previewing how the creative is intended to appear." Link: `Learn more →` `/creative-engine` |
| Integrated Email Campaigns | No badge; development status is stated in the copy | "We plan to extend the creative workflow into email campaigns, allowing users to prepare an email creative, preview the message and upload an opted-in contact list for campaign distribution. Delivery controls, consent and compliance will be central to this workflow." Link: `See the roadmap →` `/future` |

### 7.4 How it works (`#how-it-works`)

- **H2:** `How the ecosystem is designed to work`
- Ordered list rendered as a 5-step vertical or horizontal timeline (use `<ol>`):

1. **Start with your objective.** Define the product, service, audience and outcome you want your advertising to support.
2. **Prepare the creative.** Use the planned creative workflow to shape assets for the intended digital placement and format.
3. **Choose the channel.** Select the intended destination, such as a web or mobile placement, or an email campaign workflow when available.
4. **Connect to distribution.** The AdExOrbit exchange is designed to connect demand and supply partners; campaign delivery depends on supported integrations and product availability.
5. **Move toward your audience.** Build a campaign journey that can grow across relevant digital touchpoints as the ecosystem expands.

### 7.5 Why AdExOrbit (`#why`)

- **H2:** `One vision. Connected advertising capabilities.`
- Four compact glass flip cards: show an icon and title in one row on the front; reveal each description on hover or keyboard focus:
  1. **An exchange-led foundation:** a programmatic exchange connecting DSP and SSP partners.
  2. **A broader product vision:** creative production and campaign workflows are being developed alongside the exchange.
  3. **A joined-up journey:** reduce the distance between the idea, the creative and the intended distribution channel.
  4. **Built to evolve:** a technology-first approach designed to expand as integrations and product capabilities mature.

### 7.6 Audiences (`#audiences`)

- **H2:** `For brands, agencies and publishers`
- Intro: "Whether you are promoting a product, growing a service, planning a campaign or exploring advertising inventory partnerships, AdExOrbit is building technology to support a more connected digital advertising journey."
- Three cards:
  - **For advertisers and brands:** bring your campaign objective and explore the right programmatic path.
  - **For agencies and media teams:** explore an exchange-led technology partner and a developing suite of campaign tools.
  - **For publishers and supply partners:** connect with us to discuss inventory and integration opportunities. (CTA link to `/#contact`; pre-select "Publisher" in the contact form if feasible via query param `?role=publisher`.)

### 7.7 About (`#about`)

- Eyebrow: `ABOUT ADEXORBIT`
- **H2:** `Building a more connected advertising experience`
- P1: "AdExOrbit was founded around a simple belief: advertising technology should help ideas travel further, without making the journey unnecessarily complicated."
- P2: "We are not positioning AdExOrbit as just another campaign-management agency. We are building an advertising technology ecosystem—one that can support the journey from campaign concept toward creative preparation and distribution with results."
- Both paragraphs span the full width of the About copy area.
- Three glass cards:
  - **Our mission:** "To make digital advertising more connected by bringing programmatic infrastructure and practical campaign tools into one evolving ecosystem."
  - **Our vision:** "To build an accessible, integrated advertising platform that helps businesses take their ideas to relevant audiences across an expanding range of digital channels."
  - **The journey:** "We are building a complete advertising ecosystem, starting with our in-house ad exchange and expanding into creative solutions, email marketing and AI-powered advertising tools."
- About CTA: "Have an advertising objective or a partnership idea? Let's talk." → button `Let's Talk` → `/#contact`

### 7.8 Closing CTA band (`#cta`)

- **H2:** `Your next campaign starts with an idea.`
- Body: "Tell us what you want to promote, who you want to reach and where you want to show up. Let's explore how AdExOrbit can help move your advertising forward."
- Button: `Start a Conversation` → `/#contact`

### 7.9 Contact (`#contact`)

- **H2:** `Let's put your next advertising idea in motion.`
- Body: "Have a product to promote, a campaign to plan or an advertising technology partnership to explore? Tell us what you're working toward. Our team will help you understand the relevant AdExOrbit capabilities and the next steps."
- Layout: two columns on desktop. Left: microcopy cards. Right: form in a large glass panel.
- Microcopy (left):
  - **For advertisers:** Tell us about your product, audience and campaign objective.
  - **For publishers and SSP partners:** Share your inventory or integration opportunity.
  - **For DSP and technology partners:** Let's explore how our platforms can connect.

**Form (Angular typed Reactive Forms)**

| Field | Control | Required | Validation |
|---|---|---|---|
| Name | text | Yes | min 2 chars |
| Work email | email | Yes | valid email format |
| Company | text | No | max 120 chars |
| I am an | select: Advertiser / Agency / Publisher / Technology partner / Other | Yes | one of the options |
| What would you like to discuss? | text | No | max 160 chars |
| Message | textarea | Yes | min 10, max 2000 chars |
| Consent checkbox | checkbox | Yes | `I agree to be contacted about my enquiry.` (link to Privacy Policy when it exists) |
| Honeypot | hidden text, off-screen | n/a | must be empty (anti-spam) |

- Submit button label: `Send Enquiry`
- Success message (replace form, `role="status"`): "Thank you for reaching out. Your enquiry has been received. The AdExOrbit team will review your message and get back to you."
- Error: inline field errors (linked with `aria-describedby`) plus a generic failure message ("Something went wrong. Please try again or email us.") with the form data preserved.
- Submission: `ContactService.submit(payload)` posts to a configurable endpoint `environment.contactEndpoint`. If the project already has a mail/API integration, reuse it. If none exists, implement the service against the endpoint and document the expected JSON contract in `NOTES.md`. Do **not** hardcode secrets. Disable the submit button while sending and prevent double submission.
- Send payload fields: `name, email, company, role, topic, message, consent, sourcePage, submittedAt`.
- Contact SEO (for the `#contact` section, used in structured data and as a reference only): title `Contact AdExOrbit │ Programmatic Advertising Partnerships`; description `Contact AdExOrbit to discuss programmatic advertising, DSP and SSP exchange connections, publisher partnerships and upcoming creative platform capabilities.`

---

## 8. CREATIVE ENGINE PAGE (`/creative-engine`)

**SEO**

| Field | Value |
|---|---|
| Title | `Creative Engine │ Dynamic Ad Creative Platform — AdExOrbit` |
| Meta description | `Explore the AdExOrbit Creative Engine, an upcoming workflow for preparing digital ad creatives across web and mobile placements, with flexible formats and previews.` |
| Canonical | `/creative-engine` |
| Keywords (guidance) | dynamic creative, ad creative platform, responsive ad creative, banner ads, carousel ads, mobile advertising creative |

### 8.1 Hero

- Eyebrow: `THE CREATIVE LAYER OF ADVERTISING`
- **H1:** `One idea. Multiple creative possibilities.`
- P1: "A campaign shouldn't be held back by the number of formats it needs. The AdExOrbit Creative Engine is being developed to help turn a campaign idea into creative experiences designed for different digital placements."
- P2: "Choose where your message should appear, shape the format and preview the creative direction—all within a workflow designed to bring creative preparation closer to campaign distribution."
- `StatusBadge`: `In development`
- CTA: `Discuss Your Creative Workflow` → `/#contact`
- Visual: illustrative (clearly conceptual) glass mockups of a banner, a carousel and a popup on a desktop frame and a phone frame, built with HTML/CSS/SVG. Placeholder content only (no fake brand names, no metrics). Add a small caption: *"Illustrative concept. Not a live product screen."*

### 8.2 Designed around the destination

- **H2:** `Create with the placement in mind.`
- Intro: "A creative that works on a desktop website may need a different layout on a mobile screen. Our planned workflow starts with the destination, helping users prepare creative variations around the environment where the advertisement is intended to appear."
- Three cards:
  - **Choose a placement:** "Plan for web or mobile destinations. The experience is being designed to help adapt the creative composition to the selected screen or placement dimensions."
  - **Select a format:** "Explore planned formats such as standard display banners, carousels and popup-style placements. Format availability will depend on the supported publisher and placement specifications."
  - **Preview the experience:** "Review how the creative is expected to appear before moving toward publishing. The aim is to make the creative review process more visual and straightforward."

### 8.3 A planned creative workflow

Ordered list (`<ol>`, numbered 1 to 5 on this page):

1. Add your campaign idea, message and creative assets.
2. Select the intended destination, such as web or mobile.
3. Choose a supported creative format, such as a banner, carousel or popup.
4. Review the generated or arranged creative preview and refine the content.
5. When integrations and publishing workflows are available, select an eligible publisher or placement and proceed through the campaign workflow.

> Note: the source document continues numbering from the home page (6 to 10). Restart at 1 here. This is intentional.

### 8.4 Built to connect with distribution

- **H2:** `Built to connect with distribution`
- Body: "The long-term vision is to reduce the gap between creating an advertisement and preparing it for distribution. AdExOrbit is developing the Creative Engine as part of a wider ecosystem, with the in-house exchange providing the programmatic foundation."
- Internal link: `See what's next →` `/future`

### 8.5 Who it is for

- **H2:** `Who it is for`
- Bullets:
  - Brands that need to prepare campaign creative for multiple digital placements.
  - Marketing teams looking for a more structured creative preparation workflow.
  - Agencies managing creative variations across web and mobile environments.
  - Businesses that want their creative workflow to sit closer to their advertising distribution process.

### 8.6 Closing CTA

- **H2:** `Your idea is the starting point. Let's shape what comes next.`
- Body: "The Creative Engine is in development. Contact our team to discuss your requirements, share feedback or explore future collaboration."
- Button: `Talk to AdExOrbit` → `/#contact`

---

## 9. WHAT'S NEXT PAGE (`/future`)

**SEO**

| Field | Value |
|---|---|
| Title | `AdExOrbit Roadmap │ AI Creative, Mobile & Email Marketing` |
| Meta description | `See what's next at AdExOrbit: an AI-assisted creative experience, mobile-first creative tools, a dynamic ad creative engine and integrated email campaign workflows.` |
| Canonical | `/future` |
| Keywords (guidance) | AI ad creative, AI banner generator, mobile ad creative, email marketing platform, advertising technology roadmap |

### 9.1 Hero

- Eyebrow: `THE NEXT PHASE OF ADVERTISING`
- **H1:** `We're building beyond the exchange.`
- P1: "The future of advertising is not just about where an ad is placed. It is also about how quickly an idea becomes a creative, how naturally that creative fits its destination and how smoothly it moves toward the audience."
- P2: "AdExOrbit is expanding its exchange-led foundation into a broader advertising ecosystem. Here is what we're working toward."
- Status note (visible, in a glass callout): `Status note: The capabilities on this page describe our product roadmap and are not represented as currently launched services.`

### 9.2 Roadmap (render as a vertical orbit/timeline, five items, each with `StatusBadge` = `Roadmap`)

| # | Title | Text |
|---|---|---|
| 1 | AI-assisted creative generation | "We are exploring AI-assisted tools that can help transform campaign inputs into creative concepts and banner variations. The goal is to make the first step of creative production faster while keeping the advertiser in control of the message, brand and final approval." |
| 2 | Creative built for every screen | "Our planned creative workflow aims to support assets for different screen sizes and digital environments. From mobile placements to website display areas, the goal is to make creative adaptation part of the workflow rather than a separate production task." |
| 3 | A mobile-first creative experience | "We plan to explore a mobile application that makes it easier to create, review and prepare advertising creatives on the move—including AI-assisted banner concepts and email creative layouts." |
| 4 | Integrated email campaign workflow | "The planned emailer workflow will allow users to select an email campaign path, preview the creative and upload a contact list for bulk distribution. We intend to build this with responsible list management, consent, unsubscribe handling and deliverability practices in mind." |
| 5 | A more connected advertising ecosystem | "Our broader ambition is to connect more of the advertising journey—from creative preparation and channel selection to programmatic infrastructure and campaign distribution. As the platform evolves, we will expand capabilities based on partner integrations, customer needs and technical readiness." |

Item 1 or 2 should link to `/creative-engine` ("See the Creative Engine →").

### 9.3 Closing

- **H2:** `The next orbit is being built now.`
- Body: "We are building deliberately, one capability at a time. If you are a brand, agency, publisher or technology partner interested in shaping what comes next, we'd like to hear from you."
- Button: `Connect With Our Team` → `/#contact`

---

## 10. SHARED COMPONENT SPECS

| Component | Inputs | Notes |
|---|---|---|
| `StatusBadge` | `status: 'live' \| 'in-development' \| 'roadmap'` | Pill with dot. Live = solid white dot; In development = pulsing outlined dot; Roadmap = dashed border. Text always visible (never colour-only). Labels: "Live", "In development", "Roadmap". |
| `GlassCard` | `title`, content slot, optional `badge`, optional `link` | Uses `.glass`; hover raises 2px; whole-card link only if a single link exists. |
| `SectionBlock` | `id`, `eyebrow?`, `heading`, `level` (h2 default) | Wraps container, spacing, reveal. |
| `OrbitGraphic` | `variant: 'hero' \| 'divider'` | Inline SVG, `aria-hidden="true"`, CSS rotation, reduced-motion safe. |
| `CtaBand` | `heading`, `body`, `ctaLabel`, `ctaLink` | Large glass band with orbit lines behind. |
| `AppButton` | `variant`, `href/routerLink`, `fragment?` | Renders `<a>` for links and `<button>` for actions. |
| `RevealDirective` | none | Adds `.is-visible` on intersect; no-op under reduced motion or on the server. |

---

## 11. ACCESSIBILITY (WCAG 2.2 AA TARGET)

- Exactly **one `<h1>` per page**; logical H2/H3 hierarchy.
- Landmarks: `<header>`, `<nav aria-label="Primary">`, `<main id="main">`, `<footer>`.
- Contrast: body text on glass must meet 4.5:1. Test against the darkest and lightest areas behind the blur.
- All interactive elements keyboard-operable with visible focus.
- Form: every input has a `<label>`; errors announced; required fields marked with text, not colour alone.
- Decorative graphics: `alt=""` or `aria-hidden="true"`. Meaningful visuals get descriptive alt text.
- Respect `prefers-reduced-motion` and `prefers-color-scheme` (the site is dark by design; set `color-scheme: dark`).
- Hamburger drawer: focus trap, `Esc` to close, return focus to the toggle.

---

## 12. SEO IMPLEMENTATION

### 12.1 Per-route metadata

Implement `SeoService` with `set({ title, description, path, image?, type? })` which sets:
- `<title>`
- `meta[name=description]`
- `link[rel=canonical]` (absolute URL from `site.config.ts` `siteUrl`)
- Open Graph: `og:title, og:description, og:type=website, og:url, og:image, og:site_name=AdExOrbit`
- Twitter: `twitter:card=summary_large_image, twitter:title, twitter:description, twitter:image`
- `meta[name=robots]` = `index,follow` (override with `noindex` on the 404 page)

Call it from each page component (or a route `resolve`/title strategy) using the exact titles and descriptions in Sections 7 to 9. Titles and descriptions must be unique per route.

### 12.2 Rendering

- Enable Angular SSR with prerendering for `/`, `/creative-engine`, `/future` (static output is fine). Guard browser-only APIs (`IntersectionObserver`, `window`) with `isPlatformBrowser` / `afterNextRender`.
- If SSR is not feasible in this project, state it in `NOTES.md` and ensure titles/meta are still set at runtime.
- `<html lang="en">`. Set the `<meta name="theme-color" content="#000000">`.

### 12.3 Files

- `robots.txt`: allow all, reference sitemap.
- `sitemap.xml`: `/`, `/creative-engine`, `/future` with `lastmod`.
- Favicon set, `apple-touch-icon`, web manifest (optional), OG image 1200×630 (black/white orbit design with the tagline).

### 12.4 Structured data (JSON-LD)

- Add `Organization` and `WebSite` JSON-LD on the home page **using only confirmed facts**: `name: "AdExOrbit"`, `url`, `description` (short brand description), `logo`. Leave `sameAs`, address and legal name out until confirmed (put a `TODO` in `NOTES.md`).
- **Do not** add `Product` or `SoftwareApplication` schema (products are not publicly available yet).

### 12.5 Content/SEO rules

- Use keywords naturally in titles, H1/H2s, intro copy, alt text and internal links. No keyword stuffing.
- Internal links required:
  - Home platform section → `/creative-engine`
  - `/creative-engine` → `/future`
  - `/future` → `/creative-engine`
  - Home audiences (publisher) → `/#contact`
  - All pages → contact CTA
- Hero platform illustration alt text (if rendered as an informative image): "Conceptual view of the AdExOrbit programmatic advertising ecosystem connecting advertisers, DSPs, an ad exchange, SSPs and publishers."

---

## 13. PERFORMANCE

- Target Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO = 100.
- No large raster images in the hero; use SVG/CSS. Convert any images to WebP/AVIF with explicit `width`/`height`; `NgOptimizedImage` for raster images.
- Self-host fonts, preload the primary weight, limit to 2 weights.
- Limit `backdrop-filter` area and count (it is GPU-heavy): avoid nesting blurred layers; keep blur ≤ 20px; no more than about 6 simultaneously visible blurred elements on mobile.
- Lazy-load the two secondary routes. Use `@defer (on viewport)` for below-the-fold home sections that are heavy.
- Remove unused dependencies from the old structure.

---

## 14. ANALYTICS, COOKIES AND COMPLIANCE

- No analytics, tracking pixels or third-party scripts unless already present and approved. If analytics exists, load it only after consent and document it.
- The cookie consent service stores category preferences; future analytics/advertising integrations must check the corresponding consent flags before loading.
- Do not collect personal data (the contact form) without the consent checkbox and a Privacy Policy link as soon as that page exists.
- Email-marketing compliance (permission-based list upload, sender authentication, unsubscribe, suppression lists) is a **product** requirement for the future Emailer. Do not build any email-sending UI on this website.

---

## 15. TECH NOTES FOR ANGULAR 21

- Standalone components, `provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }), withComponentInputBinding())`.
- `provideHttpClient(withFetch())` for the contact service.
- Signals for UI state (menu open, scrolled, form status); typed reactive forms (`FormGroup<...>`).
- Strict TypeScript, strict templates. No `any`.
- ESLint and Prettier as already configured in the project; code must pass lint and build with zero errors.
- Environment config for `siteUrl` and `contactEndpoint`.

---

## 16. OUT OF SCOPE

- Authentication, dashboards or any product UI (the products are not live).
- Blog or CMS.
- Real campaign data, metrics, logos, testimonials or pricing.
- Email sending from the site.
- Multi-language support.

---

## 17. IMPLEMENTATION ORDER

1. Audit the existing project; list keep/change/delete in `NOTES.md`.
2. Set up design tokens, global styles, fonts and glass utilities (Section 4).
3. Build shared UI components (Section 10) and the `SeoService`.
4. Build header, footer and the app shell; configure routes and scrolling (Sections 2 and 6).
5. Build the Home sections in order (Section 7), then the contact form and service.
6. Build `/creative-engine` (Section 8).
7. Build `/future` (Section 9).
8. Add the 404 page, `robots.txt`, `sitemap.xml`, OG image, favicons and JSON-LD.
9. Accessibility, responsive and performance pass (Sections 11 and 13).
10. Remove dead code and assets; run lint and build; fill in `NOTES.md`.

---

## 18. ACCEPTANCE CHECKLIST

**Structure and navigation**
- [ ] Routes exist exactly as in Section 2; no leftover old routes.
- [ ] Header and footer nav match Section 2; About/Platform/Contact scroll correctly from every route.
- [ ] Mobile menu works with keyboard and screen reader.

**Content**
- [ ] All copy matches this spec; headings, CTAs and labels are exact.
- [ ] Creative Engine and email features carry the "In development" badge everywhere they appear.
- [ ] `/future` shows the roadmap status note.
- [ ] Footer capability note and tagline are present.
- [ ] No invented stats, logos, testimonials, publisher names or RTB-live claims.

**Design**
- [ ] Black/white glassmorphism applied consistently; no stray accent colours.
- [ ] Glass fallback works where `backdrop-filter` is unsupported.
- [ ] Layout is correct at 360px, 768px, 1024px and 1440px.
- [ ] Animations disabled under `prefers-reduced-motion`.

**Contact form**
- [ ] All fields, validation, consent checkbox and honeypot work.
- [ ] Success and error states are as specified; no double submit.
- [ ] Endpoint configurable by environment; no secrets in the repo.

**SEO**
- [ ] Unique title, description and canonical for each route (exact values from Sections 7 to 9).
- [ ] One H1 per page; OG and Twitter tags set; OG image present.
- [ ] `robots.txt`, `sitemap.xml` present; SSR/prerender confirmed or documented.
- [ ] Organization and WebSite JSON-LD present; no Product schema.
- [ ] Internal links from Section 12.5 are in place.

**Quality**
- [ ] `ng build` and lint pass with zero errors.
- [ ] Lighthouse targets in Section 13 met (or deviations documented).
- [ ] `NOTES.md` lists assumptions, TODOs (legal pages, social profiles, contact endpoint, OG image) and the keep/change/delete audit.

---

## 19. OPEN ITEMS TO CONFIRM WITH THE OWNER (DO NOT BLOCK THE BUILD)

1. Exact live status of RTB on the exchange (source doc says to confirm before publishing detailed claims).
2. Contact form destination (API endpoint or email service).
3. Legal pages: Privacy Policy, Terms of Use, Cookie Policy.
4. Logo files, social profiles, registered business details (for JSON-LD).
5. Production domain for canonical URLs and sitemap.

---

*Source: AdExOrbit Brand & Website Copy, December 2026.*
