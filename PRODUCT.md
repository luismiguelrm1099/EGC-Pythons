# EGC Pythons — Product Context

## Product Truth
- **Brand:** EGC Pythons (`@egcpythons` on Instagram)
- **Category:** Selective *Python regius* (ball python) breeding and sales showcase
- **Purpose of this build:** Commercial client pitch demo created with six real collection specimens, simulated demonstration pricing/availability, and direct WhatsApp inquiry flow (`+52 993 395 3195`) focused on specimen availability, new hatchlings, and breeding projects underway

## Core Surfaces
- `/` (`index.html`): Hybrid editorial showcase with an interactive dark-stage specimen carousel (coco-chip visual aesthetic), live-filtered genetics catalog, quick-view specimen sheet, and upcoming hatchlings/projects inquiry band
- `/ejemplares/?codigo=EGC-00X` (`ejemplares/index.html`): Shareable individual specimen sheet featuring watermark-free cutouts, lighting mode inspector (`2900K` vs `5200K`), genetic inheritance breakdown, and reference feeding data

## Non-Negotiable Constraints
- EGC Pythons exclusively breeds and sells ball pythons (*Python regius*); coco chip is purely a visual/material stage aesthetic, never a product or educational section
- Zero external runtime dependencies: all fonts, GSAP motion libraries, and WebP visual assets are self-hosted in `/assets/`
- Only clean specimen cutouts (`01-cut.webp`–`06-cut.webp`) appear across all surfaces so the pitch demo reads 100% native to EGC Pythons
