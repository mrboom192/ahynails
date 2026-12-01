# AHYNAILS ✦

Portfolio and booking website for **AHYNAILS**, the independent nail studio of artist **Amy Nguyen**.
It's built with Astro + TypeScript + Tailwind CSS v4 and deployed to **Cloudflare Workers**.

> **Before launch:** most content is still a clearly marked placeholder: sample prices, draft policies,
> illustrated nail art and a placeholder bio. Work through the [launch checklist](#launch-checklist).

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:4321  (or: astro dev --background)
npm run check        # type-check .astro + .ts
npm run build        # production build → dist/
npm run preview      # build, then run locally in the Workers runtime (wrangler dev)
npm run deploy       # build + wrangler deploy
```

Requires Node ≥ 22.

## Where to edit things

Everything business-specific is centralised in `src/data/`:

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Brand name, tagline, **contact details, hours, Instagram/TikTok links**, navigation, and the **approval switches** |
| `src/data/services.ts` | Service categories, prices, durations, descriptions, external scheduler IDs |
| `src/data/policies.ts` | Booking policy cards |
| `src/data/gallery.ts` | Gallery designs, captions, alt text, categories, featured items |
| `src/data/faq.ts` | FAQ accordion |
| `src/data/about.ts` | Amy's bio + values |
| `src/data/testimonials.ts` | Real client testimonials. **The section is hidden while this list is empty.** |
| `src/data/booking.ts` | **Scheduling provider** (Acuity / Square / none / custom), deposit display |

### Approval switches

`approvals` in `src/data/site.ts` (`bio`, `services`, `policies`, `faq`, `gallery`). While a flag is
`false`, the matching content shows a visible **Draft** notice, so invented content is never presented as
Amy's real offering. Set each one to `true` once Amy has signed off.

### Unverified details stay hidden

Contact fields, hours and social URLs default to `null`. When a field is `null`, the site hides it or
shows "coming soon". Social icons are muted, non-clickable placeholders until a URL is set.

### Adding Amy's nail photos

1. Put photos in `src/assets/gallery/`. Use JPG, PNG or WebP, about 2000px on the long edge.
2. In `src/data/gallery.ts`, import the photo (`import lilac from '../assets/gallery/lilac.jpg'`) and set `image: lilac` on the entry.
3. Astro builds responsive AVIF and WebP versions at build time. The illustrated placeholder and its
   "Placeholder" label go away automatically.

Write descriptive `alt` text for every photo, e.g. *"Almond Gel-X set with hand-painted pink orchids and gold foil"*.

### Amy's portrait

Add `src/assets/amy.jpg`, then follow the `TODO` at the top of `src/components/sections/About.astro`.

### Social share image

`public/og.png` (1200×630) comes from `scripts/generate-og.mjs`. Swap in a real photo collage when one is available.

---

## Booking & the scheduling provider abstraction

The booking page (`/book`) has four steps:

1. Choose a service.
2. Add optional extras (art, removals).
3. Review and accept the policies.
4. Pick a date and time.

A live summary shows the estimated duration, starting price, and the deposit and remaining balance when a deposit is configured.
Links such as `/book?service=gelx-art` or `/book?inspo=garden-party` (used by the "Book this service" and
"Love this set?" buttons) pre-fill the flow.

Step 4 is handled by a **provider** from `src/lib/scheduling/index.ts`, chosen in `src/data/booking.ts`:

| `provider` | Behaviour |
| --- | --- |
| `'none'` *(current)* | Shows "Online booking is opening soon" with Instagram/contact links |
| `'acuity'` | Embeds **Amy's own** Acuity scheduler in the page and preselects the appointment type |
| `'square'` | Opens **Amy's own** Square Appointments booking site in a new tab |
| `'custom'` | Reserved for the in-house D1 + Stripe + Resend system (not built yet, see below) |

To connect Acuity:

```ts
// src/data/booking.ts
provider: 'acuity',
acuity: { url: 'https://<amys-subdomain>.as.me/' },
deposit: { type: 'flat', amount: 20 }, // optional, display only. Acuity collects the actual payment
```

To preselect a service, add each appointment type's ID to `externalIds.acuity` in `src/data/services.ts`.
The ID is in Acuity → Appointment Types → *Direct link* (`?appointmentType=12345`).

> ⚠️ Only ever use AHYNAILS' own scheduling account. Never link the reference businesses' booking pages.

Swapping providers is a config change. The booking UI doesn't change. To add a new provider, write a
factory that returns a `SchedulingProvider` and register it in `src/lib/scheduling/index.ts`.

### Custom booking (not implemented, by design)

This first release uses external scheduling. If Amy later wants the fully custom system, the
planned architecture is:

- **Astro server endpoints** (`src/pages/api/*`, `export const prerender = false`) on the same Worker.
- **Cloudflare D1** with tables for services, availability rules, blocked dates, clients and appointments.
  Double-booking is prevented atomically: a `UNIQUE`/exclusion check inside a single `INSERT … SELECT … WHERE NOT EXISTS` statement, plus `pending` holds with a `hold_expires_at`.
- **Stripe Checkout** for deposits. Appointments are confirmed only by a **signature-verified webhook**,
  and holds that expire unpaid are released.
- **Resend** for confirmation, reminder and cancellation emails. Cancel and reschedule links use signed, single-use tokens.
- **R2** for client inspiration uploads and admin gallery uploads.
- **A protected `/admin` dashboard** behind Cloudflare Access, or an equivalent server-checked session.
  It would cover the calendar, appointments, availability, services, gallery, policies and payment status.

Add the bindings to `wrangler.jsonc` and secrets with `wrangler secret put` (`STRIPE_SECRET_KEY`,
`STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`). Never commit them.

---

## Deploying to Cloudflare

The marketing pages are prerendered (static) and served from Workers static assets. The adapter
(`@astrojs/cloudflare`) is already set up, so on-demand routes can be added later without changing hosting.

1. **Log in:** `npx wrangler login`
2. **Set the production URL.** It's used for canonical tags, Open Graph tags, the sitemap and robots.txt:
   ```bash
   SITE_URL=https://www.your-domain.com npm run deploy
   ```
   Or set `SITE_URL` as a build variable in Workers Builds (Cloudflare dashboard → your Worker → Settings → Build).
3. **First deploy:** `npm run deploy` publishes to `https://ahynails.<your-subdomain>.workers.dev`.
4. **Custom domain:** Cloudflare dashboard → Workers & Pages → `ahynails` → Settings → Domains & Routes → *Add custom domain*.
5. **CI (optional):** connect the GitHub repo under Workers → *Builds*, with build command `npm run build` and deploy command `npx wrangler deploy`.

Notes:

- The Astro Cloudflare adapter declares a `SESSION` KV binding by default. Wrangler auto-provisions it on the first deploy. The site doesn't currently use sessions.
- `wrangler.jsonc` holds the Worker name, compatibility date and assets config. Bindings for D1, R2 and similar go there too.
- Local secrets for `wrangler dev` go in `.dev.vars`, which is git-ignored.

---

## Project structure

```
src/
├── components/
│   ├── art/        Botanical.astro (SVG florals), NailArt.astro (photo or illustrated placeholder)
│   ├── booking/    BookingFlow.astro
│   ├── gallery/    NailShowcase.astro (signature horizontal scroller), Lightbox.astro
│   ├── layout/     Sidebar, MobileNav, Footer, PageHeader
│   ├── sections/   Hero, About, ServicesMenu, PolicyGrid, FaqList, Testimonials, FinalCta
│   └── ui/         Wordmark, Icon, SocialLinks, SectionHeading, DraftNotice
├── data/           ← all editable content & configuration
├── layouts/        Layout.astro (SEO, OG, JSON-LD, nav shell)
├── lib/scheduling/ provider abstraction
├── pages/          index, about, gallery, services, policies, book, faq, contact, 404, robots.txt
└── styles/         global.css (design tokens, paper texture, motion)
```

### Design system

- **Palette:** warm ivory `#F8F5EC`, antique cream `#EAD8C6`, soft blush `#F2D9DA`, petal `#E5B2C6`,
  orchid `#D996AF`, pistachio `#C6D1B7`, sage `#98A78E`, olive `#75865C`, botanical `#46553C`, charcoal `#302E29`.
  Two extra tones meet WCAG AA for small text: `olive-ink` `#5C6B47` and `orchid-deep` `#A4566F`. All are Tailwind tokens (`bg-blush`, `text-botanical`, …).
- **Type:** Cormorant Garamond (headings, wordmark), DM Sans (body), Pinyon Script (handwritten accents). All are self-hosted through Fontsource.
- **Motion:** reveal-on-scroll (IntersectionObserver), CSS scroll-driven parallax on decorative florals,
  and a gentle auto-drift on the showcase that pauses on hover, focus, touch or when offscreen and has a pause button.
  Everything respects `prefers-reduced-motion`.
- **No framework runtime:** interactivity is small, inlined vanilla scripts. React islands can be added later if they're ever needed.

## Launch checklist

- [ ] Amy approves the bio and portrait. Set `approvals.bio = true`.
- [ ] Real services, prices and durations are entered. Set `approvals.services = true`.
- [ ] Policies are reviewed and approved. Set `approvals.policies = true`.
- [ ] FAQ answers are confirmed. Set `approvals.faq = true`.
- [ ] Real nail photos are added. Set `approvals.gallery = true`.
- [ ] Instagram and TikTok URLs, contact email, service area and hours are verified in `site.ts`.
- [ ] Scheduling provider is connected in `booking.ts`.
- [ ] `SITE_URL` is set to the real domain. `public/og.png` is regenerated or replaced.
- [ ] Testimonials are added only if genuine and permitted.
