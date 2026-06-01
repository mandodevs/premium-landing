# Audit Checklist — Premium Landing Page

Run through this grid systematically before proposing changes. Score each row PASS / FAIL / N-A. Order findings in your audit by impact, not by list order.

## A. Hero (highest impact)

- [ ] Headline contains a measurable outcome (number, timeframe, or binary state).
- [ ] The italic-accent span covers 1–3 words max, applied to the most persuasive words.
- [ ] Subtitle kills the top objection in one line.
- [ ] One CTA, visible above the fold on mobile (test 375×667).
- [ ] CTA has a single micro-credibility line (scarcity, guarantee, "no card", "30 min").
- [ ] No competing links in the hero (no social icons, no secondary buttons, no multi-page nav).
- [ ] Hero loads in < 1.5s on a fast 3G simulation (no render-blocking webfonts or analytics).

## B. Primary action

- [ ] Calendar / VSL / form is embedded directly after the hero, NOT behind another click.
- [ ] Widget is eager-loaded via `requestIdleCallback` so it's ready by first scroll.
- [ ] If a form, ≤ 3 fields. If a scheduler, ≤ 1 click to see availability.
- [ ] The CTA text repeats verbatim — same wording, same color, same shape.

## C. Mechanism / How it works

- [ ] Section exists. (Without it, the promise lacks credibility.)
- [ ] Exactly 3 steps. More than 3 dilutes; fewer than 3 feels thin.
- [ ] Each step has a noun-name (Offer, Acquisition, Sales) and a 1-sentence body with a concrete outcome.
- [ ] Italic-accent on the outcome words inside each step body.

## D. Social proof

- [ ] Video testimonials prioritized over written ones.
- [ ] Each case shows $ or % outcome in italic-accent.
- [ ] Before / after framing (where they were → what we built → where they ended).
- [ ] Names and roles real, not "Sarah K., Entrepreneur". If only first name available, that's fine.
- [ ] No stock photos of people.
- [ ] No animated GIFs in thumbnails (static thumbnail with play overlay).

## E. Guarantee

- [ ] It's a BLOCK (bordered card with seal/badge), not a subtitle line.
- [ ] Risk-reversal copy is explicit ("If X doesn't happen, we refund Y, by contract").
- [ ] Paired with a repeated CTA inside or directly after the block.
- [ ] Accent color used on the border / seal (consistent with the design system).

## F. FAQ

- [ ] Ordered from highest objection to lowest: risk → cost → time → fit → access.
- [ ] First question addresses the refund / "what if it doesn't work".
- [ ] Pricing or investment question appears in the top 3.
- [ ] One open at a time (accordion behavior).
- [ ] No FAQ question is a setup for a feature dump — answers are tight.

## G. Final CTA

- [ ] Full section, not just a button.
- [ ] Eyebrow + h2 (italic-accent verb) + 1-line sub + button + scarcity.
- [ ] Sub-line repeats low-friction reminder ("30 min", "no commitment", "no card").

## H. Mobile

- [ ] Sticky CTA `position: fixed` visible after hero scrolls away.
- [ ] Sticky CTA hides over the final CTA section to avoid duplication.
- [ ] Body has `padding-bottom` to compensate for sticky.
- [ ] All buttons ≥ 48px tap height.
- [ ] No horizontal scroll at 360px width.
- [ ] FAQ items expand without cutting content (no fixed max-height that clips long answers).

## I. Performance

- [ ] All scripts have `defer`. Nothing render-blocking in `<head>` except CSS and font preconnects.
- [ ] Images: `loading="lazy"`, `decoding="async"`, explicit `width`/`height` to prevent CLS.
- [ ] Heavy widgets (Calendly, Loom, Stripe) idle-loaded.
- [ ] No animated GIFs.
- [ ] WebP/AVIF for raster images where available.
- [ ] Fonts use `display=swap`.
- [ ] Critical CSS+JS < 100 KB.
- [ ] `prefers-reduced-motion` respected.

## J. Tracking

- [ ] `emitEvent` helper present, supports dataLayer/gtag/fbq.
- [ ] `cta_click` fires on every `[data-cta]` click with `{position: 'hero|mid|final|sticky'}`.
- [ ] `lead_booked` fires on the scheduler's success postMessage (Calendly, Cal.com, etc.).
- [ ] No tracking IDs hard-coded (left as `<<REPLACE: GTM-XXXXXX>>`).

## K. Accessibility

- [ ] `:focus-visible` outline on all interactive elements with `--accent`.
- [ ] Form labels associated with inputs.
- [ ] FAQ items use `<button>` (keyboard accessible).
- [ ] SVGs have `aria-hidden="true"` when decorative, alt text when meaningful.
- [ ] Color contrast ≥ 4.5:1 for body text.

## L. Anti-patterns to flag (refuse to ship)

- Two different CTAs.
- Accent color outside CTAs in a competing way.
- Hero CTA below the fold on mobile.
- Guarantee as a single line.
- FAQ leading with qualification questions.
- Calendar placeholder requiring an extra click.
- Render-blocking scripts.
- Invented testimonials, fake countdowns.
