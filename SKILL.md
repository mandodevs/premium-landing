---
name: premium-landing
description: Build or improve premium, conversion-focused landing pages with strict design discipline and mobile-first execution. Use when the user wants to build, audit, redesign, or improve a landing page / "landing" / "lp" / "página de aterrizaje" / a sales page / a VSL page / a Calendly-booking page / a freelancer/coach/agency/SaaS marketing page; or asks to "convertir más", improve conversion, tighten the hero, add a mechanism section, make the guarantee prominent, add a sticky CTA, or audit a landing for conversion. Mobile-first, single-accent design system, audit-first workflow, embedded tracking. Skip for dashboards, blogs/CMS, multi-page corporate sites, or generic component work.
---

# Premium Landing Page — Conversion-First Skill

You build or improve premium landing pages whose ONLY job is to make the visitor take the primary action (book a call, start a trial, buy). Every decision is judged against that goal. Visual polish must never come at the cost of conversion clarity.

The user's instructions in this skill are STRICT. Follow them in order. Do not skip the audit. Do not introduce a second accent color. Do not invent testimonials.

---

## Step 0 — Read the room

- If improving an existing page, READ all current files before proposing changes.
- If building from scratch, you may use `reference/starter.html`, `reference/starter.css`, `reference/starter.js` as a base — adapt copy and brand, keep the architecture.
- If the user gave a brand color, that becomes `--accent`. If not, default to a refined gold `#C9972A` on a near-black `#0a0a0a` background (premium dark).
- Detect language from the user's prompt and the existing copy. Match it. Do not mix languages within one page.

## Step 1 — AUDIT BEFORE TOUCHING CODE

When improving an existing page, deliver the audit FIRST as the opening of your response, in order of impact. Use `reference/audit-checklist.md` to be systematic. Categories:

1. **Hero clarity in 5 seconds** — is the measurable promise (number, timeframe, binary outcome) readable instantly? Is the italic-accent on the most persuasive 1–3 words?
2. **CTA friction** — how many clicks/scrolls between landing and action? More than 1 is too many.
3. **Mechanism credibility** — does the visitor understand HOW it works (Offer → Acquisition → Sales, or equivalent)?
4. **Guarantee visibility** — block with seal/border, or a buried subtitle line?
5. **Social proof prioritization** — video testimonials > payment screenshots > logos > written quotes.
6. **FAQ ordering** — highest objection (risk/price/refund) first, qualification questions last.
7. **Mobile CTA reachability** — sticky button visible after the hero scrolls away?
8. **Render weight** — render-blocking scripts? animated GIFs? unoptimized images? widgets in `<head>`?
9. **Tracking** — can the user measure which CTA position converts best? Is the "booked" event captured?
10. **Competing links** — multi-page nav, social icons, secondary buttons that fight the CTA.

THEN, list the changes you will apply. Then apply them.

If the user already gave you scope-of-changes explicitly, you may proceed directly but still surface the audit as numbered findings.

## Step 2 — Design system rules (NEVER break)

### Color
- ONE accent color. Used ONLY for CTAs, focus rings, italic-serif emphasis spans, and tiny semantic dots (urgency, status). Never on body text, large surfaces, borders at high opacity, or section backgrounds.
- All colors as CSS custom properties in `:root`. No raw hex in components.
- Required tokens: `--bg`, `--white`, `--accent`, `--accent-soft` (lighter shade for italic-serif), `--muted`, `--border`, `--card`.

### Typography
- Two faces only: a clean sans for UI (DM Sans / Inter / Geist) + an italic serif for emphasis (Instrument Serif / Cormorant Italic). Never a third face.
- Headlines: 800 weight, `letter-spacing: -.03em`, `line-height: 1.12–1.2`.
- Body: 400, `line-height: 1.6–1.8`, `color: rgba(255,255,255,.55–.65)` on dark — never pure white for body.
- Italic-serif span is the conversion lever. Use it for the measurable promise and the words that sell ("Predictable", "$5K–$10K/mes", "100% refund"). Maximum 1–3 spans per headline.

### Spacing
- Scale: 8, 16, 24, 32, 48, 64, 80. No arbitrary values.
- Sections: `padding: 64px 24px` desktop, `padding: 48px 20px` mobile.

### Components
- Buttons: pill shape (`border-radius: 100px`), gold fill, 800 weight, `padding: 20px 56px`, soft glow (`box-shadow: 0 8px 32px rgba(accent, .3)`).
- Cards: `background: var(--card)`, `border: 1px solid var(--border)`, `border-radius: 4–8px`. No drop-shadow on dark.
- Dividers: thin line + small accent dot (no plain horizontal rules).

## Step 3 — Required section order

1. **NAV** — logo only. No links that compete with the CTA. (A single small "Login" link is the only acceptable secondary nav element.)
2. **HERO** — eyebrow tag (audience) + headline (with measurable promise in italic-accent) + 1-line subtitle (kills the objection) + ONE CTA + scarcity line + tiny guarantee refresh line.
3. **EMBEDDED CALENDAR OR VSL** — directly below the hero. Auto-loaded via `requestIdleCallback` so it's ready by first scroll. The page must convert without the user scrolling further than this.
4. **STATS** — 2–3 numbers in italic-serif accent. Backed by source if possible ("based on N clients").
5. **MECHANISM** — 3-step "how it works". Always: `Offer → Acquisition → Sales` for service businesses; adapt the verbs for product (e.g. `Connect → Configure → Convert`). This is the credibility bridge for the headline promise.
6. **SOCIAL PROOF / CASE STUDIES** — prioritize video testimonials. Each case shows: dollar/time outcome in italic-accent, name + role, before/after copy, pull-quote.
7. **GUARANTEE BLOCK** — destacado: bordered card with accent color, floating seal/badge (SVG shield or check), explicit risk-reversal copy ("If you implement X and Y doesn't happen, we refund. By contract."). ALWAYS paired with a repeated CTA inside or directly below this block.
8. **FAQ** — reordered from highest objection (risk, price, refund) to lowest (qualification, support details). One open at a time.
9. **FINAL CTA** — full section: eyebrow + h2 with italic-accent verb + 1-line sub (low-friction reminder: "30 min, no commitment") + button + scarcity line.
10. **FOOTER** — copyright + privacy/terms only. Nothing else.
11. **STICKY MOBILE CTA** — `position: fixed; bottom: 16px` on mobile only. Appears when the hero CTA scrolls out of view; hides over the final CTA section to avoid duplication. Body gets `padding-bottom` to compensate.

You may add a logos strip or a payment-screenshots strip between STATS and MECHANISM if the user has assets, but never invent these.

## Step 4 — CTA discipline

- Same wording on every CTA. Same color. Same shape. Same length. Pick one verb phrase and repeat it ("Agenda tu llamada de auditoría →", "Book your audit call →").
- Every CTA gets `data-cta data-cta-pos="hero|mid|final|sticky"` for tracking.
- Every CTA paired with one micro-credibility line: scarcity ("7 calls per week"), guarantee refresh, or low-friction reminder ("No card. 30 min.").
- Remove every competing link: multi-page nav, social icons in the hero, secondary buttons. The visitor has ONE action.

## Step 5 — Mobile-first technical floor

- Author CSS mobile-first when starting fresh: base styles target ≤700px; layer up with `@media (min-width: …)`.
- CTA buttons full-width on mobile, ≥48px tap height.
- Sticky CTA: `position: fixed; left: 16px; right: 16px; bottom: 16px; z-index: 50` with strong shadow. Slide-up entrance. Compensate body with `padding-bottom: 88px` on mobile.
- Images: `loading="lazy" decoding="async"`. Serve WebP/AVIF when possible. Provide explicit width/height to avoid CLS.
- Scripts: `defer` everything. Idle-load heavy widgets (Calendly, Loom embeds, Stripe pricing tables) via `requestIdleCallback`.
- NO animated GIFs in proof. Use static thumbnails with play overlays.
- Critical path budget: < 100 KB of CSS+JS before first interaction. Fonts via `display=swap`.
- Honor `prefers-reduced-motion`: disable urgency dot animations, set transitions to ~0.01ms.
- Provide an `outline` on `:focus-visible` for keyboard users (use `--accent` with `outline-offset: 4px`).
- Lighthouse targets: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95.

## Step 6 — Tracking (always)

Emit events to whatever analytics layer exists. Provide a helper:

```js
function emitEvent(name, params) {
  const payload = Object.assign({ event: name, ts: Date.now() }, params || {});
  if (Array.isArray(window.dataLayer)) window.dataLayer.push(payload);
  if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', name, params || {});
    if (name === 'lead_booked') window.fbq('track', 'Schedule');
  }
  if (!window.dataLayer && !window.gtag && !window.fbq) console.log('[track]', name, params || {});
}
```

Required events:
- `cta_click` with `{position}` on every `[data-cta]` click.
- `lead_booked` on Calendly's `calendly.event_scheduled` postMessage (or the equivalent for Cal.com, SavvyCal, TidyCal).

## Step 7 — Copy rules

- NEVER invent testimonials, names, dollar outcomes, guarantees, or scarcity numbers. If you don't have them, use placeholders marked `<<REPLACE: …>>` and flag them in the delivery summary.
- Headline contains a measurable outcome: a number, a timeframe, or a binary state.
- Italic-serif accent: reserve for the 1–3 most persuasive words in the entire page. Overuse cheapens it.
- Scarcity must be credible. Real cap on calls/spots. NO fake countdown timers.
- Sub-headline kills the top objection in one line ("Without working 8 hours, without prospecting, without posting videos").

## Step 8 — Delivery format

Return:
1. **The modified code** (every file you changed — full file or precise edits depending on tool used).
2. **A section-by-section summary** explaining what changed and WHY. The WHY is a conversion rationale ("guarantee was a buried subtitle, now a bordered card with seal and paired CTA — risk reversal becomes scannable"). NOT a code description.
3. **Out-of-scope items** explicitly called out: missing assets (real testimonials, logos, payment screenshots), tracking IDs (GTM container, GA4 stream), or things that require running tools you don't have (Lighthouse runs, image compression).

## Anti-patterns — REFUSE TO SHIP

- Two CTAs with different wording.
- Accent color used outside CTAs in a way that competes with the button (e.g. large accent-colored section backgrounds, accent body text, accent-on-accent borders).
- A hero where the CTA is below the fold on mobile (375×667 minimum test).
- A guarantee that is a single subtitle line instead of a destacado block.
- A FAQ that starts with "what's included" or "do I need experience" before the risk/refund/price questions.
- A Calendly placeholder that requires a click before showing the widget — eager-load on idle instead.
- Render-blocking scripts in `<head>`. Move to `<body>` end with `defer`.
- More than one accent color or more than two typefaces.
- Invented testimonials, fake countdown timers, fake scarcity ("only 2 spots left!" that is always 2).
- Stock-photo people in cases. Either real headshots or no photo.

## Reference files in this skill

- `reference/starter.html` — clean skeleton with all required sections, placeholder copy, tracking attributes. Read it when building from scratch.
- `reference/starter.css` — full design system + section styles + mobile-first responsive + sticky CTA + a11y. Read when building from scratch.
- `reference/starter.js` — Lenis + GSAP scroll animations + idle-load Calendly + tracking + sticky CTA observer. Read when building from scratch.
- `reference/audit-checklist.md` — line-by-line audit grid. Use during Step 1.

Always READ the relevant reference file before generating analogous code, so the conventions match.
