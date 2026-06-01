# premium-landing — Claude Code Skill

Build or improve **premium, conversion-focused landing pages** with strict design discipline and a mobile-first technical floor.

The skill encodes a tight playbook:
- **Audit-first workflow** — Claude lists conversion problems by impact before touching code.
- **Single-accent design system** — one accent color used only on CTAs, one sans + one italic-serif typeface, premium dark by default.
- **Required section order** — Hero → embedded Calendar/VSL → Stats → Mechanism (3 steps) → Social proof → Guarantee block → FAQ (highest objection first) → Final CTA → Sticky mobile CTA.
- **Mobile-first** — full-width CTA, sticky button after the hero leaves view, ≥48px tap targets, render budget < 100 KB critical path.
- **Embedded tracking** — `cta_click` per position, `lead_booked` on Calendly scheduled.
- **Anti-patterns it refuses** — two different CTAs, accent color outside CTAs, fake countdowns, invented testimonials, guarantee as a subtitle line, render-blocking scripts.

---

## Install

### Option A — User-level (recommended, available in every project)

Place the `premium-landing` folder under your user skills directory:

| OS | Path |
|---|---|
| macOS / Linux | `~/.claude/skills/premium-landing/` |
| Windows | `C:\Users\<you>\.claude\skills\premium-landing\` |

If you got this folder by other means, just move/copy it there. The final layout:

```
~/.claude/skills/premium-landing/
├── SKILL.md
├── README.md
└── reference/
    ├── starter.html
    ├── starter.css
    ├── starter.js
    └── audit-checklist.md
```

### Option B — Project-level (only available inside one project)

Place it under `.claude/skills/premium-landing/` inside your repo. Useful when you want the playbook versioned with the project and shared with teammates.

### Verify it loaded

Restart Claude Code (or start a new session) and run:

```
/help
```

The skill should appear under "Available skills" as `premium-landing`. If it doesn't, double-check the path and that `SKILL.md` has valid YAML frontmatter.

---

## Use

The skill auto-triggers from natural-language prompts. You almost never need to invoke it explicitly. Examples that trigger it:

### Build from scratch

```
Build me a premium landing page for my SaaS that converts free trials.
Goal: trial signup. Brand color teal. Calendly-free flow.
```

```
Necesito una landing para un coach de fitness. Tono premium, mobile-first.
La meta es agendar una llamada de descubrimiento. Garantía de devolución.
```

### Improve an existing page

```
Mejora la landing que está en /lp para que convierta más. La meta es la llamada.
```

```
Audit and rebuild the conversion flow on landing/index.html. Sticky mobile CTA missing.
```

### Real-world project examples

10 realistic prompts across different niches. Copy-paste, edit the brand specifics, fire. Each one auto-triggers `premium-landing` by description match.

#### 1. Real estate — luxury broker

```
Construye una landing premium para mi agencia de bienes raíces de lujo en Miami.
Meta: agendar una visita privada a propiedades de $3M+. Tono exclusivo,
fotografía full-bleed, calendar embebido para tours. Paleta: dorado champagne
sobre crema. Incluye testimonios de compradores, mapa de zonas premium
(Brickell, Coral Gables, Coconut Grove) y un bloque de "qué incluye la visita".
```

#### 2. Performance marketing agency

```
Build a landing page for our performance marketing agency. Goal: book a free
growth audit. Niche: DTC e-commerce brands doing $50K–$500K/mo. Brand color
emerald green on near-black. Show 3 case studies with ROAS lift and revenue
delta per client. Mechanism: Audit → Ads → Scale.
```

#### 3. Online course / digital product

```
Necesito una landing para vender mi curso de copywriting persuasivo a $497 USD.
Meta: completar la compra en Stripe (NO llamada, no calendar). Garantía de
30 días sin preguntas. Incluye: módulos, bonus, testimonios en video de alumnos
con sus resultados ($X facturados / clientes cerrados). Reemplaza la sección
de Calendar por un pricing card destacado.
```

#### 4. Health coach / nutritionist

```
Build a landing for my 1:1 nutrition coaching program. Goal: book a 30-min
discovery call. Niche: women 35–50 dealing with hormonal weight gain and
perimenopause. Warm, empathetic tone — no body-shaming, no before/afters in
swimsuits. Soft palette (sage green accent on warm ivory). Strong guarantee:
visible progress in 60 days or full refund.
```

#### 5. Dental clinic — implants specialist

```
Crea una landing para mi clínica dental en Madrid, especializada en implantes
dentales y rehabilitación oral. Meta: agendar primera cita gratuita y TAC 3D
incluido. Mostrar antes/después (con consentimiento), financiamiento desde
€80/mes, garantía de por vida en implantes. Logos de marcas de implantes
(Straumann, Nobel Biocare). Color acento azul clínico discreto.
```

#### 6. B2B SaaS — book a demo

```
Build a landing page for our B2B SaaS that automates invoice approvals for
mid-market finance teams. Goal: book a 20-min product demo. ICP: Controller or
VP Finance at companies with 100–500 employees. Brand color deep navy.
Mechanism: Connect (ERP) → Route (approvals) → Pay. Replace the testimonials
section with logo strip + 2 written case studies including time-saved metrics.
```

#### 7. Immigration attorney

```
Necesito una landing para mi despacho de abogados de inmigración en USA,
enfocado en visas EB-2 NIW para profesionales latinoamericanos. Meta: agendar
consulta inicial pagada de $250 (es filtro, no fricción). Tono profesional,
firme y empático. Incluye testimonios de aprobaciones reales (nombre +
profesión + país), tasa de aprobación del despacho, y FAQ con "¿qué pasa si
me niegan?" como primera pregunta.
```

#### 8. Online personal training

```
Build a landing for my online personal training program. Goal: book a free
strategy session. Niche: busy professionals 35–50 who want to lose 15+ lbs
without spending 2 hours a day in the gym. Show real client transformations
(8–12 weeks), sample week of programming, and a clear money-back guarantee
if they follow the plan for 60 days. Bold red accent on charcoal.
```

#### 9. Premium web design agency

```
Construye una landing para mi agencia de diseño web premium. Meta: agendar una
llamada de auditoría UX/conversión de 30 minutos. Nicho: startups SaaS Series A
y B con ARR de $1M–$10M. Mostrar 4 proyectos con métrica de conversión antes/
después (uplift %), stack técnico (Next.js, Framer, Webflow) y proceso en 3
pasos: Audit → Design → Ship. Paleta minimalista: blanco roto + acento violeta.
```

#### 10. Wealth management — post-exit founders

```
Build a landing for my wealth management firm targeting tech founders post-exit
($2M–$20M liquid). Goal: book a complimentary portfolio review call. Tone:
conservative, fiduciary-first, NO flashy animations or hype copy. Navy and
charcoal palette with a single muted gold accent. Emphasize: fee-only structure,
no commissions, fiduciary by law. Include a single written testimonial from a
named exited founder (placeholder for now). Add a "what to bring to the call"
checklist instead of a generic FAQ.
```

---

### Force the trigger (manual invocation)

If the skill is configured to be slash-invocable in your setup, type:

```
/premium-landing improve the page in ./marketing-site so the CTA is reachable on mobile
```

(Otherwise just describe the task in plain language — the description in `SKILL.md` will match.)

---

## What Claude will do, step by step

1. **Read your current files** (if improving an existing page).
2. **Deliver an audit** — a numbered list of conversion problems ordered by impact.
3. **List the changes** it intends to apply.
4. **Apply the changes** — keeping your design system intact, never adding a second accent color.
5. **Return a section-by-section summary** explaining WHY each change matters for conversion.
6. **Flag missing assets** explicitly (real testimonials, payment screenshots, tracking IDs, etc.).

If you only want the audit and no code changes, say so up front:
```
Just audit the landing — don't change anything yet.
```

---

## What the skill provides

- **`SKILL.md`** — the playbook Claude reads when triggered. The strict rules.
- **`reference/audit-checklist.md`** — the systematic grid Claude uses for Step 1.
- **`reference/starter.html` / `starter.css` / `starter.js`** — a clean, runnable skeleton with all 11 required sections, placeholder copy marked `<<REPLACE: …>>`, design tokens, tracking, sticky CTA, and animations. Claude reads these when building from scratch so your output is consistent across projects.

---

## Customize for your brand

Open `SKILL.md` and edit:

- The **default accent color** (`#C9972A`) and background (`#0a0a0a`) in Step 0.
- The **typography pair** (DM Sans + Instrument Serif) in Step 2.
- The **section order** in Step 3 — e.g. add a "Pricing" section before FAQ if you sell direct.
- The **CTA copy convention** in Step 4 — e.g. require it to end with an arrow `→`.
- The **tracking events** in Step 6 — add your own (`pricing_view`, `demo_request`, etc.).

For project-specific overrides without editing the global skill, drop a `.claude/skills/premium-landing/SKILL.md` inside the project — project-level skills win over user-level when both exist.

---

## Update the starter template

When you finish a landing page that came out particularly well, you can fold those improvements back into `reference/starter.html`/`.css`/`.js` so future runs benefit. Keep the starter neutral (placeholders, not real copy) so it works for any niche.

---

## Anti-pattern: don't load this skill for non-landing work

The description in `SKILL.md` excludes dashboards, blogs/CMS templates, multi-page corporate sites, and generic component work. If you find Claude triggering it on the wrong tasks, tighten the description's "Skip for" clause.

---

## License / attribution

Yours to copy, modify, and ship. No attribution required.
