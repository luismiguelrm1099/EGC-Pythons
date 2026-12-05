# EGC Pythons — Design System (`DESIGN.md`)

## Visual Direction: Hybrid Editorial ("Coco Chip & Basking Amber")
Grounded in the real material environment of selective *Python regius* breeding:
1. **Dark Terrarium Habitat (Hero, Specimen Stage, Closing Contact):** Deep humus and toasted coconut husk chips (`#110c08` to `#2a2018`) illuminated by a `2900K` halogen basking spot (`#e0a346`), engineered to maximize chromatic contrast on caramel, butter-yellow, hypo, and ultramel python scales.
2. **Light Dry-Coir Editorial Gallery (Catalog, Husbandry Section, Quick-View Sheet):** Sun-dried coconut fiber and warm sand (`#f3ece1` ground, `#faf6f0` cards, `#e7dccb` recessed filter console, `#1e1610` espresso ink, `#8a4916` roasted husk accent) for effortless multi-card comparison and genetic reading.

## Color Tokens

### Dark Habitat Ramp
- `--dark-deep`: `#110c08`
- `--dark-bg`: `#16100b`
- `--dark-surface`: `#1f1711`
- `--dark-raised`: `#2a2018`
- `--dark-line`: `rgba(245, 237, 226, 0.10)`
- `--dark-ink`: `#f5ede2`
- `--dark-ink-secondary`: `#cbbba8`
- `--dark-ink-muted`: `#9e8c78`
- `--amber-accent`: `#e0a346` (paired with `#1a120a` ink on fills)

### Light Dry-Coir Ramp
- `--light-bg`: `#f3ece1`
- `--light-surface`: `#faf6f0`
- `--light-recessed`: `#e7dccb`
- `--light-raised`: `#efe5d6`
- `--light-line`: `rgba(31, 23, 17, 0.10)`
- `--light-ink`: `#1e1610`
- `--light-ink-secondary`: `#57473a`
- `--light-ink-muted`: `#736050`
- `--husk-accent`: `#8a4916`

### Brand Signature Blue (Border-Only Accent, Sampled from EGC Logo)
- `--egc-blue`: `#0c2175` (exact dominant blue of "EGC" in `egc-logo.webp`)
- `--egc-blue-light-edge` / `--egc-blue-light-strong`: `rgba(12, 33, 117, 0.34)` / `0.68` (used exclusively for crisp `1px` borders on image frames and secondary buttons on light surfaces)
- `--egc-blue-dark-edge` / `--egc-blue-dark-strong`: `rgba(66, 99, 219, 0.46)` / `rgba(94, 128, 240, 0.78)` (hue-matched lifted edge for dark habitat frames and controls)

## Typography
- **Display (`--font-display`):** `Bricolage Grotesque` (variable `500–600`, sentence case, `-0.03em` optical tracking on display headings, zero uppercase eyebrow kickers)
- **Interface & Body (`--font-sans`):** `Onest` (`400–500`, measure capped ≤ 65ch)
- **Codes, Telemetry & Figures (`--font-mono`):** `JetBrains Mono` (`500`, `font-variant-numeric: tabular-nums` on specimen codes `EGC-001`, temperatures `31.4 °C`, relative humidity `65% HR`, sex notation `0.1` / `1.0`, and MXN prices)

## Geometry & Spacing
- Strict `4px` base grid (`4, 8, 12, 16, 20, 24, 32, 48, 64, 80, 96`)
- Nested radii: `20px` terrarium viewport / panels, `16px` specimen cards (`8px` inner padding -> `8px` plinth radius), `8px` buttons/inputs, `6px` genetic locus tags

## Motion Grammar (Emil Kowalski + GSAP)
- **Primary UI Curve (`--ease-out`):** `cubic-bezier(0.23, 1, 0.32, 1)` (`power4.out` in GSAP)
- **Sheet / Drawer Curve (`--ease-drawer`):** `cubic-bezier(0.32, 0.72, 0, 1)`
- **Press Feedback:** `:active { transform: scale(0.97) }` across interactive controls (`130–150ms`)
- **Carousel Choreography:** Pre-mounted cutouts cross-dissolve in parallel (`240ms` exit / `360ms` enter) while the oversized coco-chip bed and foreground chips pan at staggered parallax ratios; keyboard arrow navigation switches instantaneously without motion lag
- **Catalog Filtering:** `GSAP Flip` (`360ms`, `power3.out`, `absoluteOnLeave: true`) so exiting cards vacate layout space immediately
- **Accessibility & Pointer Hygiene:** Hover transitions gated behind `@media (hover: hover) and (pointer: fine)`; full `prefers-reduced-motion: reduce` support in CSS and `gsap.matchMedia()`
