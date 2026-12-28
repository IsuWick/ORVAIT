# CLAUDE.md

This file guides Claude Code (claude.ai/code) in this repo. **Read this map before opening files.** Most files are large. Use the line hints with `Read offset/limit` or `Grep` rather than reading whole files.

## Project

OrvaIT company marketing site (https://orvait.com). OrvaIT is a software / AI company in Colombo, Sri Lanka.
Stack: **Next.js 15.5 App Router, React 19, TypeScript, Tailwind v4** (Tailwind is imported but mostly unused). No backend, no DB, no API routes, no env vars, no tests. `next.config.ts` is empty. Path alias `@/*` → `src/*`.

## Commands

```bash
npm run dev      # dev server at localhost:3000
npm run build    # production build (run to verify changes; there is no test suite)
npm run lint     # ESLint via Next.js
npm start        # serve production build
```

## File map (lines ≈ size)

```
src/app/
  layout.tsx            110  Root: global metadata/SEO, Organization JSON-LD, <Nav/>, <main paddingTop:68px>, <Footer/>
  globals.css          1011  Global design system (dark theme), see "Styling"
  home.css                   Homepage-only LIGHT theme, every selector scoped under `.home`
  light.css                  Shared LIGHT page kit for /services, /products, /products/<slug> (wrapper `.pp`, plus
                             `.pl-*` listing, `.sv-*` services), and the `.wa-*` WhatsApp picker / `.pk-*` packages
                             used on the homepage too. Imported by each of those pages.
  page.tsx              807  Homepage (/), server component, imports home.css
  not-found.tsx          18  404 page
  sitemap.ts / robots.ts     SEO routes (sitemap list is hand-maintained; blog posts are added from blog/posts.ts)
  blog/posts.ts              Blog content: `posts` array (newest first), body blocks {h2}|{p}|{ul}. Add posts here only.
  blog/layout.tsx + blog.css Light reading theme, every selector under `.blog`
  blog/page.tsx, blog/[slug]/page.tsx  Index + statically generated post pages (BlogPosting JSON-LD, WhatsApp CTA)
  about/page.tsx        225  HIDDEN: returns null; original page is commented out below line 7
  careers/page.tsx      483  /careers: `jobs` array (L41), applications via mailto:hr@orvait.com, JobPosting JSON-LD
  contact/page.tsx      223  /contact: contact cards (L69), <form> at L118 (NOT wired, no submit handler)
  invoice/page.tsx     1260  /invoice: internal invoice generator ("use client"), FROM identity L5, DEFAULT_DATA L158,
                             counter in localStorage "orva_inv_counter", prints via window.print(). Not in nav/sitemap.
  products/page.tsx          /products: light listing (hero + Orbit, ORVA AURUM flagship card, product cards from
                             catalog.ts, promises, CTA band). Server component.
  products/catalog.ts        Product data for the small product pages (aurum, insight, flow, guard) + links to recruit
  products/[slug]/page.tsx   /products/aurum|insight|flow|guard: light page (light.css, under `.pp`): hero with 3D
                             orbiting emblem, Aurum reel, features, who-it's-for, price + WhatsApp CTA, other products
  products/recruit/page.tsx 11  /products/recruit: metadata, renders RecruitContent
  products/recruit/RecruitContent.tsx 1031  "use client": coreFeatures L9, steps L20, integrityFeatures L28,
                             pricingPlans L37, marqueeTags L43, mockup components from L695
  services/page.tsx          /services: light page. `services` array (9 services: gets, typical time, best for) and `steps`
                             at the top; jump links, WhatsApp "Ask about this" per service, hospitality/products callouts,
                             PackagePicker (#packages), process, CTA band.
  services/hospitality-tourism/page.tsx 775  /services/hospitality-tourism: own inline CSS string `htCss` L19,
                             PkgCard L244, warm beige palette (not site tokens); hotel + tourism packages
src/components/
  Nav.tsx                65  "use client": links (desktop L32, mobile L55); LIGHT_ROUTES=["/"] gives light nav on homepage
  Footer.tsx             99  Server component: `columns` array at top (Services/Products/Company links), contact, wordmark,
                             bottom bar. Styles in globals.css (`.site-footer`, `.footer-*`). Don't use <nav> inside it:
                             globals styles bare `nav` as the fixed top bar.
  AurumReel.tsx         240  "use client": ORVA AURUM video player. Autoplays WITH SOUND when ≥50% in view (IntersectionObserver);
                             if the browser refuses sound (no click/tap/key on the page yet) it plays muted and unmutes
                             at the first page interaction. Pauses off screen; respects a manual pause or mute.
                             No autoplay for reduced-motion/Save-Data.
                             Custom controls only (play, seek, time, mute): no download/fullscreen/PiP/cast, context menu
                             blocked. Any `a[href="#aurum-reel"]` on the page plays it with sound.
  HeroBackdrop.tsx      150  "use client": homepage hero canvas (dot grid wave, data packets, pointer glow); tune GAP/DOT/GLOW_RADIUS at top
  ScrollReveal.tsx       47  "use client": IntersectionObserver wrapper; props delay, direction(up|fade|left|right|scale), threshold
  ClientStories.tsx     135  "use client": homepage client list + story panel; exports ClientStory/ClientStep types
  LocalTime.tsx          25  "use client": live Colombo time shown in the homepage hero
  WhatsAppPicker.tsx         "use client": homepage #start "No forms" picker (business + need chips → wa.me message)
  PackagePicker.tsx          "use client": homepage #pricing tabs + cards. `tabs` data at top, prices in LKR AND USD
                             (USD by default, LKR for Asia/Colombo timezone, choice saved in localStorage "orva_currency")
  Motion.tsx                 "use client", mounted once in layout: data-reveal[="tilt"|"zoom"|"left"|"right"] (fade in on
                             scroll, stagger with style {"--i": n}), data-loop (CSS loops pause off screen), data-tilt[="deg"]
                             (pointer 3D tilt + glare, mouse only). data-scrub="tilt"|"parallax" and the top .scroll-progress
                             bar are pure CSS scroll timelines. CSS: "MOTION" in globals.css. Never put data-tilt or
                             data-scrub on the same element as data-reveal (all set transform): nest them.
  Orbit.tsx                  3D emblem (words circling a centre tile, pointer tilt) used in the light page heroes
  SplitWords.tsx             Headline words rise in on load (CSS only). Used on the homepage, blog and product h1s.
src/lib/whatsapp.ts          WA_NUMBER and waLink(message): use for every WhatsApp link
public/                      favicon.png, client logos (*logo.*), team photos, recruitment images, Google verification html
```

### Homepage (`src/app/page.tsx`) structure
Editorial design: no icons, mockups, tickers or stats. Motion (see Motion.tsx) must stay transform/opacity only, with no per-scroll JS. Only add real claims.
ORVA AURUM "Book a demo" opens WhatsApp. The hero dot canvas sinks and the text lifts as you scroll (CSS scroll timeline in home.css).
Data at top: `clientStories` (~L57, real clients, also drives the hero logo row), `services`, `otherProducts`, `steps`. `Head` helper = section label (left column) + h2/lead (right).
Sections: hero (Colombo time, "Now building" note, scrolling client logos), #work (ClientStories), #services, #start (WhatsAppPicker), #pricing (PackagePicker), #products (ORVA AURUM flagship card `#aurum`: white details half with chip, logo tile + title, `aurumFeatures` ticks and CTAs; reel fills the right half (`.home-flagship-media`, min 16:9). The card's height follows the video, so keep the details column compact (one-line tick titles) or it will grow taller than the video. Then `otherProducts`: Recruit, Insight, Flow, Guard), #process, dark contact band (runs into the footer).
ORVA AURUM assets in /public: `ORVA AURUM product.mp4` (1920×1080, 60s), `Orva Aurum Virtual Jewelry Logo.png` (navy bg #000d27, which the card matches), `orva-aurum-poster.jpg` (frame at 0:35). Its product page is `/products/aurum`.
Keep the hero's "Now building" note current: it should name a real ongoing project.

### Routes & visibility
| Route | In Nav | Notes |
|---|---|---|
| `/` | logo | light theme |
| `/products` | Products | light theme |
| `/products/recruit` | via Products | dark theme (own page) |
| `/products/aurum`, `/insight`, `/flow`, `/guard` | via Products | light theme (Nav `isLightRoute` regex) |
| `/services` | Services | light theme |
| `/services/hospitality-tourism` | via Services | own warm theme; linked from homepage and /services |
| `/careers`, `/contact` | yes | |
| `/blog`, `/blog/[slug]` | Blog | light theme (Nav `isLightRoute`) |
| `/about` | commented out | hidden, but still listed in the sitemap |
| `/invoice` | no | internal tool |

To re-enable About: restore the page in `about/page.tsx` and uncomment the links in Nav.tsx (2 places) and Footer.tsx (L89).

## Conventions

- Pages are Server Components and export `metadata` (title, description, keywords, canonical `https://orvait.com/...`, OpenGraph, Twitter). Interactive pages use the pattern `page.tsx` (metadata) + `XContent.tsx` (`"use client"`).
- Anything using hooks or browser events needs `"use client"`.
- Content lives in **const arrays at the top of each page file**. Edit the data, not the JSX.
- When adding a route, also add it to `sitemap.ts`, Nav.tsx (desktop and mobile lists) and Footer.tsx if it should be linked.
- Styling mixes CSS classes and inline `style` props. Some pages embed CSS strings in `<style>` tags (RecruitContent, hospitality-tourism).
- Company contact details: hello@orvait.com, hr@orvait.com, +94 71 451 6562 (WhatsApp wa.me/94714516562), LinkedIn company/orvait.

## Styling

Fonts (Syne, DM Sans) load via `next/font/google` in `layout.tsx` as `--font-syne` / `--font-dm-sans`, mapped to `--font-display` / `--font-body`. Never add a font `@import url()` to globals.css: it lands after Tailwind's rules and browsers ignore it. `globals.css` imports Tailwind. Its sections, in order: Typography, Scroll reveal, Keyframes, Backgrounds, Buttons, Cards, Layout, Badges & Chips, Stat numbers, Page hero, Icon box, Nav (+ `nav-light` variant ~L559), Footer, Forms, Scrollbar, responsive grid helpers (~L643–740), Collaborators strip (~L868), and media queries (≤1024 L911, ≤768 L928, ≤480 L988).

**Global tokens (`:root`, dark theme):**

| Token | Value | Role |
|---|---|---|
| `--navy` / `--navy-2` / `--navy-3` | `#060c19` / `#0a1524` / `#0f1e35` | Backgrounds |
| `--teal` | `#00c9a7` | Accent / CTA (`--teal-dim`, `--teal-mid`, `--teal-glow` = alpha variants) |
| `--white`, `--gray-1` | `#fff`, `#f0f4f8` | Headings |
| `--gray-2` | `#c8d6e5` | Body text |
| `--gray-3` | `#7a94b0` | Muted text |
| `--gray-4` | `#3a5068` | Tertiary |
| `--font-display` / `--font-body` | Syne / DM Sans | Headings, labels, buttons / body |
| `--radius-sm/md/lg/xl` | 10/16/24/32px | |
| `--ease-out`, `--ease-in-out` | cubic-beziers | |

Key classes: `.container`, `.section`, `.section-sm`, `.card`, `.btn-primary`, `.btn-outline`, `.chip`, `.pill`, `.label`, `.display-xl/lg/md`, `.teal`, `.grid-bg`, `.glow-teal`, `.fade-up` / `.fade-up-d1–d4`, `.reveal-*` + `.revealed` (ScrollReveal), `.form-input`, `.page-hero`.

**Homepage tokens (`home.css`, `.home` scope, light theme):** `--h-bg`, `--h-bg-soft`, `--h-ink`, `--h-body`, `--h-muted`, `--h-line`, `--h-line-2`, `--h-teal`, `--h-teal-ink` (#00806b, use for teal text on white), `--h-amber-ink`, `--h-dark`. h1/h2 use Syne 600; h3 and body use DM Sans. Classes are prefixed `home-` (e.g. `home-section`, `home-section-soft`, `home-head`, `home-split`, `home-btn home-btn-primary`, `home-link`). Keep every new homepage selector under `.home`.

## Known gaps

- Keep videos in `public/` well under GitHub's 100 MB file limit (`ORVA AURUM product.mp4` was compressed from 118 MB to ~19 MB: H.264 CRF 24, maxrate 2.5 Mbps, AAC 128k, faststart).

- The contact form has no submit handler or backend.
- No Privacy Policy or Terms pages exist (the contact form text still mentions a privacy policy).
- `/about` is hidden but still listed in the sitemap.
