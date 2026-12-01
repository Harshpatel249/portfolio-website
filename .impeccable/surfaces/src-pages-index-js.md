---
version: 1
slug: "src-pages-index-js"
primary_target: "src/pages/index.js"
related_targets: []
---

## Scope
Single route `/` (src/pages/index.js): Harsh Patel's personal home. Mode: Experience (a portfolio; the work and the person lead, the interface recedes). Code-led build; no image generation available.

## Audience, job, content, constraints
Harsh himself first; then colleagues, peers, the occasional recruiter or client following a link. Job: leave with a specific picture of who Harsh is, where he worked, what he studied, what he built, and an open door by email. Content: every fact in `src/assets/details.json` (4 roles, 11 projects, 10 techs), the two degrees, the "Honorable Mention" line, resume URL, mailto, four social links, portrait `src/assets/me_web_4.jpeg`. Constraints: no invented facts, metrics or claims; WCAG AA; keyboard access; reduced motion.

## Direction contract
THESIS: The category-standard developer portfolio, played straight and finished impeccably: a fixed identity column beside a scrolling record. It refuses the centred-hero-plus-card-grid template and the navy/teal look this site used to wear; convention is the commitment, craft is the point of view.
OWN-WORLD: Warm graphite ground (not navy, not pure black), off-white text in two quiet greys, one amber accent used only for links, the active nav line, focus, the primary Email button and the period after the name. Schibsted Grotesk for all prose and headings; Fragment Mono only for dates and stack tags (data, not costume). Hairline rules, rows not cards, tinted hover surfaces, pill tags, authored SVG icons in one 1.5px stroke.
STORY: The visitor reads name, role and a one-line about, sees exactly where on the page they are via the nav, reads the four roles and two degrees as a dated record, scans eleven projects with stacks and repo/live links, then emails Harsh or opens the resume.
FIRST VIEWPORT: Desktop: two columns inside a 1200px container. Left (sticky, full height): "Harsh Patel." at ~56px, "Consulting Engineer at Psyncopate Technologies" beneath, the one-line about, the section nav with growing indicator lines, then Resume link and four social icons pinned to the bottom. Right: About prose with the portrait and recent-tech list, already readable above the fold. Mobile: the identity block stacks on top, Resume as the primary action, sections follow with sticky blurred section labels.
FORM: The standing exit / canon path. seed: none (pinned) — the user asked for "the normal dev dark mode design". Craft bar: brittanychiang.com (v4/v5 era), leerob.io, paco.me. Signature interaction: the scroll-spy nav whose indicator line grows and brightens for the active section; motion grammar is one orchestrated load-in of the identity column, then only state transitions (hover tint, arrow nudge, line growth), all ease-out, all off under reduced motion.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Memorable moment
The nav line extending as each section comes into view, and project rows that light up as a whole on hover.

## Unresolved
None.
