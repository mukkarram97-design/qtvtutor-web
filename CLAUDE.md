# QTV Tutor — website rebuild

Next.js 15 (App Router) + TypeScript + Tailwind v4 + GSAP/ScrollTrigger + Lenis + Motion (Framer Motion).
Replaces the WordPress site at https://www.qtvtutor.com.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build
```

## Where things live
- `src/lib/site.ts` — ALL content: courses, journey, steps, features, stats, testimonials, FAQs, plans, phones, nav. Edit content here, never inside components.
- `src/app/*` — routes: `/`, `/courses`, `/courses/[slug]`, `/fees`, `/free-trial`, `/about`, `/faq`, `/contact`, `/privacy`, `/terms`
- `src/components/layout` — Header (mega menu + mobile drawer), Footer, SmoothScroll (Lenis ↔ GSAP ticker), WhatsAppFloat
- `src/components/home` — one file per homepage fold
- `src/components/ui` — shared: CourseExplorer, TrialForm, PageHero, FaqList, RubStar, Logo, RevealHeading
- `src/lib/gsap.ts` — registers ScrollTrigger + useGSAP once; `prefersReducedMotion()`

## Design system (do not drift from this)
| Token | Hex | Use |
|---|---|---|
| night | #0C2E25 | Dark sections, hero, mega menu |
| emerald | #1D9A74 | Brand green from live site — primary buttons, stats band |
| deep | #197056 | Brand dark green — hovers, logo "tutor" |
| gold | #C9A54A | Arabic calligraphy, primary CTA, accents |
| sage | #EEF3EE | Light page background |
| violet | #7C3AED | SECONDARY: dashboards, charts, gradients, Ustadh AI |
| rose | #F472B6 | SECONDARY: highlights, progress, gradient ends |
| ink | #10201B | Body text |

Type: **Clash Display** 600 (headings, from Fontshare CDN in layout.tsx; Space Grotesk is the local fallback), **Inter** (body, 18px base), **Amiri** (all Arabic).
Buttons: 10px radius (`.btn`). Glass: `.glass` (on dark), `.glass-light` (on light), `.glass-dark`. Gradients: `.text-gradient`, `.text-gradient-gold`, `.btn-violet`.
Motion layer: liquid `.blob`s, `.dash-flow` lines, `.pulse-ring`, `.shine` buttons, GSAP scrub tilts/clip reveals. All disabled under reduced motion.

Rules:
- Homepage order: Hero → ClassroomDemo (3D tilt dashboard + floating glass cards) → Audiences → Journey (pinned horizontal) → Suites (device mockups) → Ecosystem diagram → How it works → Courses → Gallery → Stats → Features → Testimonials → App → Final CTA.
- Device mockups are code (`components/mockups/Devices.tsx`); photos/video go in slots listed in IMAGES.md.
- No all-caps eyebrow labels, no "A · B · C" meta strings, no identical card grids, no fade-up on every section.
- Numbered markers only for real sequences (Journey, How it works, course outcomes).
- Every GSAP effect must check `prefersReducedMotion()`; every interactive element needs visible focus.
- Arabic text always uses `.arabic` (Amiri, rtl). Double-check diacritics on any Quranic text you add — and give surah:ayah references.
- CTA wording is consistent: "Get 3 Free Classes" → form button "Get My 3 Free Classes" → success "Request Received."
- Title Case (Chicago) for headings, card titles, buttons, nav, chips and CTAs: small words (a, an, the, and, but, or, nor, for, so, yet, as, at, by, in, of, on, to, up, via, with, from, into) stay lowercase unless first or last. Body copy, FAQ answers, quotes and Arabic stay as written. No CSS text-transform.
- Nav theme: every top-level section carries `data-nav-theme="dark|light"` (dark islands inside light sections too); the header pill reads it to switch text/logo colour.

## Lead capture (v3)
- Offer everywhere: **3 free trial classes** (+ free level check). Confirm this matches what admissions actually offers.
- `components/lead/AssessmentWizard.tsx`: 5-step form (who, age/level, goals, schedule/teacher, contact) → course recommendation → "Confirm on WhatsApp" with answers pre-filled. Saves progress in localStorage. Used on /free-trial and the homepage final section (#assessment).
- `components/ui/TrialForm.tsx`: short form for course and contact pages, same WhatsApp handoff.
- Both POST to `src/app/api/lead/route.ts` (STUB: logs only). Connect email/Sheet/CRM + Turnstile there.
- `OfferCTA` = informative CTA (what's included). `StickyCTA` = slim bar after the hero; hides near any `[data-lead-form]`; dismissible per session.
- Nav: full-width at top, floats into a liquid-glass pill on scroll (`.nav-glass`, animated rim, `layoutId="nav-liquid"` hover).
- Splash: `components/splash/Splash.tsx`, homepage only, about 3s, skippable; Hero waits for the `qtv:splash-done` event. Route loader: `app/loading.tsx`.
- Credentials fold: Ijazah seal + sanad chain + Trustpilot link. Only add claims you can prove. No star rating is shown until you add the real Trustpilot score.

## Ustadh AI (Quran agent)
- UI: `components/agent/UstadhAgent.tsx` + custom mark `UstadhIcon.tsx`. Mounted in layout.tsx on every page.
- Backend: `src/app/api/agent/route.ts` is a STUB with an Anthropic SDK example and the system prompt.
- Connect: `npm i @anthropic-ai/sdk`, add `ANTHROPIC_API_KEY` to `.env.local`, replace the stub. Ground answers in a vetted Quran text + translation and have a scholar review the prompt. Never let it invent ayat or ahadith.

## Before launch — TODOs
1. **Logo**: save https://www.qtvtutor.com/wp-content/uploads/2024/03/logo-2.svg as `public/brand/logo.svg` (currently falls back to the live URL, then a typeset wordmark).
2. **Prices**: fill `plans[].price` in `site.ts` from https://www.qtvtutor.com/feeplans/
3. **Form**: create `src/app/api/register/route.ts` (email/CRM/WhatsApp Business API + Cloudflare Turnstile) and call it from `TrialForm.tsx`.
4. **Testimonials**: replace the shortened quotes with exact Trustpilot reviews (with permission).
5. **Email** in `site.ts` — confirm the real address.
6. **Privacy / Terms** — paste current legal text.
7. **Redirects**: map old WordPress URLs (e.g. `/feeplans/`, course slugs) to new routes in `next.config.ts` `redirects()` so SEO isn't lost.
8. **i18n**: live site offers English/French/German — add `next-intl` when ready.
9. Blog: migrate WordPress posts (MDX or headless WP via WPGraphQL).

## Recommended skills & MCP for this project (Claude Code)
Skills (install into `.claude/skills`):
```bash
/plugin marketplace add anthropics/skills          # then install frontend-design
npx -y skills add github/awesome-copilot --skill premium-frontend-ui --agent claude-code
npx -y skills add freshtechbro/claudedesignskills --skill modern-web-design --agent claude-code
npx -y skills add dylantarre/animation-principles --skill web-motion-design --agent claude-code
npx skills add LottieFiles/motion-design-skill
```
Review any third-party skill's SKILL.md before installing. These are community repos.

MCP servers (see `.mcp.json`):
- **Higgsfield** (`https://mcp.higgsfield.ai/mcp`): generates the hero/section video loops. Needs a paid Higgsfield plan, and every MCP generation uses credits.
- **Figma**: if a designer produces frames, pull them with `get_design_context`.
- **Playwright** or **Chrome DevTools MCP**: screenshot each fold at 1440 and 390 widths after changes.

## Higgsfield video slots
`Hero.tsx` already plays `/public/video/hero.mp4` behind the hero at 25% opacity, and skips it when the file is missing or reduced motion is on. Keep clips 6–10 s, seamless loop, 1920×1080, H.264, under 4 MB, no people's faces and no text. Suggested prompts:
- Hero: "slow dolly through dark emerald Islamic geometric lattice, gold light rays through mashrabiya, dust motes, cinematic, seamless loop"
- Journey (optional background): "macro of gold-leaf Arabic calligraphy being illuminated on parchment, shallow depth of field, slow pan"
- Final CTA: "soft dawn light over a quiet mosque courtyard with geometric tiles, gentle camera drift"

To add a clip to another fold, copy the `<video>` block from `Hero.tsx`.
