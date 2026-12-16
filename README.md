# Smotiva Digital Website

The public website for **Smotiva Digital Ltd**: a Vite + React single-page app with a custom client-side router, shared editorial components, a structured blog, and a serverless contact form.

## Technologies

- **React 18** + **TypeScript** (strict)
- **Vite 7** for development and production builds
- **Tailwind CSS 3** for styling, with the existing Lufga / General Sans fonts
- **Framer Motion** and **GSAP** for motion
- **Radix Accordion** for the Services FAQ
- **PostHog** for consented analytics and session replay
- **Vercel** hosting and one serverless function (`api/contact.ts`)
- **Resend** transactional email API for contact-form delivery (called with `fetch`; no SDK dependency)

## Installation

Requires Node.js 20 or newer (the project is developed on Node 24).

```bash
npm ci
```

Copy `.env.example` to `.env` for local development and fill in any values you need:

```bash
cp .env.example .env
```

## Environment variables

| Variable | Where used | Required | Purpose |
| --- | --- | --- | --- |
| `VITE_POSTHOG_API_KEY` | Browser | Optional | PostHog project key. Analytics stays off when empty. |
| `VITE_POSTHOG_HOST` | Browser | Optional | PostHog ingest host. Defaults to `https://us.i.posthog.com`. |
| `RESEND_API_KEY` | Server (`api/contact.ts`) | Yes, for live email | Resend API key. **Never** prefix server secrets with `VITE_`. |
| `CONTACT_FROM_EMAIL` | Server (`api/contact.ts`) | Yes, for live email | Verified sender on a Resend-verified domain, e.g. `Smotiva Website <website@smotiva.com>`. |

All `VITE_` values are bundled into the browser build. Do not put email credentials or any other secret in a `VITE_` variable or in frontend code.

### Contact-form deployment setup

1. Create a Resend account and add the sending domain (for example `smotiva.com`).
2. Add the DNS records Resend shows for domain verification and wait until the domain is verified.
3. Create an API key with permission to send email.
4. In Vercel, open the project → **Settings → Environment Variables** and add `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` for Production (and Preview if needed). Apply the changes with a new deployment.
5. Redeploy. The recipient is fixed to `contact@smotiva.com` in `api/contact.ts`.

The Vite dev server does not run Vercel functions, so the form will show its delivery-error state during plain `npm run dev`. To test the full form and API locally, use Vercel's CLI (`vercel dev`) with the same environment variables set locally. Live delivery has not been verified until the Resend key, verified sender, and deployment are in place.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts Vite on `http://localhost:3000` (network-visible). |
| `npm run build` | Creates the production build in `dist/`. |
| `npm run preview` | Serves the production build on port 3000 with SPA fallback. |
| `npm run typecheck` | Runs strict TypeScript checks for the app, Vite config, and API function. |
| `npm run check` | Runs `typecheck` followed by the production `build`. |

There is no ESLint or automated test runner configured. TypeScript strict mode, the production build, and manual checks in the browser are the current quality gates. Do not add a framework unless the team needs one.

## Project structure

```text
api/
  contact.ts                 Vercel serverless contact endpoint
public/                      Static images and SVG artwork
scripts/
  figma.mjs                  Optional Figma export helper (needs .env.local tokens)
src/
  components/
    site/                    Shared site chrome and editorial pieces
      Navbar.tsx, Footer.tsx, SocialLinks.tsx
      CTA.tsx, EditorialCta.tsx, EditorialHero.tsx
      Brush.tsx, BrushArrow.tsx, anim.tsx, BackToTop.tsx, ...
    ui/
      button.tsx             Shared button system (variants + sizes)
      accordion.tsx          Shared Radix accordion primitives
  lib/
    routes.ts                Route paths, static page titles, route list
    router.tsx               Router provider, <Link>, section scrolling
    navigation.ts            Header links and explicit footer groups
    social.ts                Official social media URLs
    seo.ts                   Route metadata, canonical URL, JSON-LD
    contactValidation.ts     Validation shared by form and API
    posthog.ts, consent.ts   Consented analytics
    utils.ts                 Tailwind-aware class merge helper
  pages/
    Router.tsx               Route table and metadata wiring
    HomePage.tsx, AboutPage.tsx, ServicesPage.tsx, ...
    contact/                 Contact page sections (form lives here)
    services/                Services sections, service detail page/data
    who-we-work-with/        Audience page sections
    blog/
      BlogPage.tsx           Blog listing
      article/               Shared article page and body renderer
      articles/              Article data, types, schema, registry
    ...                      Page-specific sections next to their page
  assets/fonts/              Self-hosted font files
  index.tsx                  App entry point
tailwind.css                 Global styles, font faces, base rules
tailwind.config.js           Theme tokens and animations
```

## Architectural conventions

- **Routes have one source of truth.** `src/lib/routes.ts` exports `ROUTES`, `RoutePath`, service slugs, and static page titles. `src/pages/Router.tsx` maps each path to a page and its metadata. `src/lib/router.tsx` provides navigation, `<Link>`, and new-tab-safe external handling.
- **Navigation is typed against routes.** Header links live in `primaryNav`; footer links live in explicit `footerNavGroups` columns (never array indexes). Add a link in one place.
- **Social links are centralised.** URLs live in `src/lib/social.ts`; the existing SVG icons live in `src/components/site/SocialLinks.tsx`. The footer and contact page both use this component.
- **Shared buttons use one component.** `src/components/ui/button.tsx` exports `Button` and `buttonVariants`. Use `href` for links (renders an anchor; internal links go through `<Link>`) and omit `href` for real actions (renders `<button>`). External HTTP links open in a new tab with `rel="noopener noreferrer"`, and disabled links get `aria-disabled`.
- **Blog data is structured, not duplicated markup.** Article copy lives in `src/pages/blog/articles/`; one shared template renders every article. `ArticleBody.tsx` handles paragraphs, headings, lists, optional FAQs, optional sources, optional research notes, and clickable URLs.
- **Reduced motion is respected.** CSS animations/transitions are reduced in `tailwind.css`. Framer Motion uses `MotionConfig reducedMotion="user"` plus explicit `useReducedMotion()` branches in shared animation utilities. GSAP reveals, brush draws, hero motion, parallax, page reveals, and animated scrolling are skipped when the visitor prefers reduced motion.
- **Secrets stay server-side.** Only `api/contact.ts` reads `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`. The browser only talks to `/api/contact`.
- **Preserve the design.** Components contain Figma-derived responsive sizing and geometry. Make surgical changes rather than reworking layouts.

## How to add a page

1. Add the path to `STATIC_ROUTE_PATHS` (or the appropriate dynamic list) in `src/lib/routes.ts`.
2. Add its document title to `STATIC_PAGE_TITLES` in the same file.
3. Create the page component under `src/pages/` and its sections under a nearby folder.
4. Import it in `src/pages/Router.tsx` and add an entry to `routeTable` with path, title, render function, and any SEO fields.
5. Add navigation links in `src/lib/navigation.ts` if the page should appear in the header or footer.
6. `vercel.json` already rewrites non-API paths to `index.html`, so deep links work on refresh. Vite's SPA plugin handles dev and preview.

## How to add a button variant or size

Open `src/components/ui/button.tsx`.

- Add a style entry under `buttonVariants.variants.variant` (examples: `primary`, `secondary`, `outline`, `ghost`, `text`, `destructive`).
- Add a height/padding entry under `buttonVariants.variants.size` (`sm`, `md`, `lg`).
- Use it as `<Button variant="outline" size="lg" href="/contact">...</Button>` or `<Button variant="primary" loading={isSaving} onClick={...}>Save</Button>`.

`Button` supports `fullWidth`, `icon` + `iconPosition` (`start` / `end`), `loading`, `loadingLabel`, `disabled`, and normal anchor/button attributes. Internal and external links remain anchors; actions remain buttons.

## How to add or change navigation

- Header: edit `primaryNav` in `src/lib/navigation.ts`.
- Footer: edit the relevant group in `footerNavGroups` (one array per visual column). `Footer.tsx` renders each group directly.
- Contact CTA target: change `contactHref` in `src/lib/navigation.ts`.

## How to add a social platform

1. Add the platform id and official URL to `socialLinks` in `src/lib/social.ts`.
2. Add the matching icon artwork to `socialIcons` in `src/components/site/SocialLinks.tsx`, keyed by the same id.
3. No footer or contact-page changes are needed; all `SocialLinks` instances update together.

Current official URLs are configured in `src/lib/social.ts`, including the supplied Instagram URL exactly as provided.

## How the contact form works

1. `src/pages/contact/sections/ContactFormSection/ContactFormSection.tsx` keeps the existing fields and layout. It validates in the browser with `validateContactSubmission` from `src/lib/contactValidation.ts`.
2. Name, email, and message are required; email format and lengths are checked. Optional phone/service/company/subject values are also validated.
3. The submit button shows a spinner and is disabled while a request is in flight; a ref also blocks duplicate clicks.
4. The form sends JSON to `POST /api/contact`, with a hidden honeypot field (`website`) and a page-load timestamp (`startedAt`).
5. `api/contact.ts` rejects non-POST requests, oversized bodies, honeypot fills, too-fast submissions, invalid fields, and excessive requests from one IP (in-memory, best-effort per warm serverless instance; 5 submissions per 10 minutes).
6. The endpoint builds plain-text and HTML email containing name, email, phone, company, service, subject, message, and submission time. It sends through Resend with the fixed recipient `contact@smotiva.com`, the fixed subject **“New Website Enquiry — Smotiva Digital”**, the configured sender, and `reply_to` set to the visitor's email.
7. Only an HTTP 2xx response with `{ "ok": true }` shows the success message. Provider/config/network errors show a useful error and never claim the message was sent. Internal provider details are logged server-side, not returned to visitors.

Spam protection is intentionally dependency-free: honeypot, minimum submit time, validation, body limit, and per-instance rate limiting. If durable global rate limiting or CAPTCHA is needed later, add it at the platform/provider layer rather than exposing secrets in the browser.

## How blog articles are managed

Published articles live in `src/pages/blog/articles/`:

- `types.ts` defines the article and block model.
- `digitalGap.ts` contains the current article's exact editorial content and SEO metadata.
- `schema.ts` builds BlogPosting and BreadcrumbList JSON-LD.
- `index.ts` is the article registry used by the blog listing and router.
- `article/ArticlePage.tsx` is the shared page shell; `article/ArticleBody.tsx` renders structured blocks.

To add an article:

1. Create a new data file in `articles/` with a unique `slug` and `path: \`/blog/<slug>\``.
2. Fill `title` (on-page H1), `seo.title`, `seo.description`, `seo.keywords`, `category`, `author`, `featuredImage`, and `blocks`.
3. Use block types: `heading` (H2 section), `subheading` (H3), `paragraph`, `list` (`ordered` optional), `statement`, `note`, and `faqs`.
4. Optional fields: `excerpt` (listing/header summary), `titleHighlight` (phrase to underline), `faqs` + `faqHeading`, `sources`, `researchNote`, and `cta` (`heading`, `body`, `buttonLabel`). Put `{ type: "faqs" }` in `blocks` where the FAQ section should appear. Sources and CTAs render only when supplied.
5. Add the article to the `articles` array in `articles/index.ts`. Its route and SEO metadata are generated automatically from the registry.
6. Keep article copy exact; do not rewrite supplied editorial content when editing data.

The current article's URL is `/blog/digital-gap-businesses-online-presence`, its on-page title is `The Digital Gap: Why Businesses Need a Strong Online Presence`, and its SEO title is `The Digital Gap: Why Businesses Need an Online Presence`.

## Figma helper

`scripts/figma.mjs` is an optional internal helper for reading Figma frames. It expects `FIGMA_TOKEN` and `FIGMA_FILE_KEY` in `.env.local` (git-ignored). It is not part of the runtime or build.
