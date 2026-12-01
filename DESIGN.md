---
name: Harsh Patel
description: A personal developer home in warm graphite, set as a fixed identity column beside a scrolling, dated record.
colors:
  graphite: "#131211"
  graphite-raised: "#1b1a18"
  graphite-high: "#232120"
  hairline: "#2c2a27"
  bone: "#edebe7"
  stone: "#aaa69f"
  ash: "#8d887f"
  lamp-amber: "#f2b75b"
  lamp-amber-bright: "#f6c87d"
  amber-ink: "#1a1206"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.375
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  row-title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "\"ss01\""
  body-sm:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.12em"
  data:
    fontFamily: "Fragment Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.25rem
    letterSpacing: "0em"
    fontFeature: "\"tnum\""
  tag:
    fontFamily: "Fragment Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.25rem
rounded:
  sm: "4px"
  lg: "12px"
  full: "999px"
spacing:
  hair: "6px"
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "64px"
  section: "96px"
  section-lg: "128px"
components:
  button-primary:
    backgroundColor: "{colors.lamp-amber}"
    textColor: "{colors.amber-ink}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.lamp-amber-bright}"
    textColor: "{colors.amber-ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.lamp-amber}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
  button-outline-hover:
    backgroundColor: "{colors.lamp-amber}"
    textColor: "{colors.amber-ink}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.stone}"
    rounded: "{rounded.full}"
    size: "40px"
  icon-button-hover:
    backgroundColor: "{colors.graphite-raised}"
    textColor: "{colors.bone}"
  tag:
    backgroundColor: "{colors.graphite-high}"
    textColor: "{colors.stone}"
    typography: "{typography.tag}"
    rounded: "{rounded.full}"
    padding: "1px 10px"
  record-row:
    backgroundColor: "transparent"
    textColor: "{colors.stone}"
    rounded: "{rounded.lg}"
    padding: "24px"
  record-row-hover:
    backgroundColor: "{colors.graphite-raised}"
    textColor: "{colors.stone}"
  nav-item:
    textColor: "{colors.ash}"
    typography: "{typography.label}"
    padding: "10px 0"
  nav-item-active:
    textColor: "{colors.bone}"
  text-link:
    textColor: "{colors.bone}"
  text-link-hover:
    textColor: "{colors.lamp-amber}"
---

# Design System: Harsh Patel

## Overview

**Creative North Star: "The Graphite Logbook"**

A developer's record kept in a warm, dim room: graphite paper, bone-white ink, one amber lamp. The system is the category-standard developer portfolio played straight and finished carefully. A fixed identity column (name, role, one-line about, section nav, resume and socials) sits beside a scrolling record of about, experience, education, projects and contact. Convention is the commitment; craft is the point of view. The interface recedes so the person and the work lead.

Density is calm and readable, not sparse: prose at 16px with generous 1.65 leading, rows separated by hairlines rather than boxed into cards, and large vertical breathing room between sections (96 to 128px). Depth is tonal, never cast. Motion is one orchestrated load-in of the identity column, then only state transitions, all on a single ease-out curve and all off under reduced motion.

This world deliberately replaces the site's former navy/teal look, and it refuses the centred-hero-plus-card-grid template.

**Key Characteristics:**
- Warm graphite ground (not navy, not pure black) with off-white ink in two quiet greys.
- One amber accent, rationed to links, the active nav line, focus, the primary Email button and the period after the name.
- Schibsted Grotesk for everything readable; Fragment Mono only for data (dates, stack tags).
- Hairline-divided rows, not cards; a row lights up as a whole on hover.
- A scroll-spy nav whose indicator line grows and turns amber for the active section.
- One authored SVG icon family on a 24px grid with a 1.5px round stroke.

## Colors

A near-monochrome warm-graphite palette with a single amber lamp; every grey leans slightly yellow-brown so nothing reads as cold blue-black.

### Primary
- **Lamp Amber** (`lamp-amber`): the only chromatic color. Inline link hover, link underlines (at 45% alpha), the active nav line, the focus ring, the Resume outline (at 55% alpha) and fill on hover, the Email button fill, the text-selection highlight and the period after "Harsh Patel". Also the caret color.
- **Lamp Amber Bright** (`lamp-amber-bright`): the hover state of the filled Email button only.
- **Amber Ink** (`amber-ink`): text on any amber fill (Email button, Resume hover, selection, skip link).

### Neutral
- **Graphite** (`graphite`): page ground for `html` and `body`, browser `theme-color`, scrollbar track. The sticky mobile section labels use it at 84% opacity behind a backdrop blur.
- **Graphite Raised** (`graphite-raised`): the tinted hover surface of record rows and icon buttons; the portrait frame background.
- **Graphite High** (`graphite-high`): stack-tag pill fill.
- **Hairline** (`hairline`): 1px row dividers, the education list's top and bottom rules, the footer rule, the portrait border, the scrollbar thumb.
- **Bone** (`bone`): headings, the name, the role line, the first About paragraph, the contact statement, inline link text, active and hovered nav labels.
- **Stone** (`stone`): default body text and secondary prose; icon buttons and project source/live links at rest.
- **Ash** (`ash`): dates, inactive nav labels and lines, bullet dashes, the footer, the education footnote.

### Named Rules
**The One Lamp Rule.** Amber is the only hue on the page and it marks only things you can act on or where you are (links, active nav, focus, the Email button) plus the single period after the name. Never use it for decoration, section backgrounds, icons at rest or headings.

**The Warm Grey Rule.** Every neutral is warm (hue toward yellow-brown). Do not introduce cool slate, navy or pure `#000`/`#fff`.

## Typography

**Display Font:** Schibsted Grotesk (variable 400–900, with ui-sans-serif, system-ui fallback)
**Body Font:** Schibsted Grotesk
**Label/Mono Font:** Fragment Mono 400 (with ui-monospace, SFMono-Regular, Menlo fallback)

**Character:** One sturdy news grotesque does all the speaking, from the tight bold name to quiet body prose; a narrow monospace appears only where the content is data, giving dates and stacks a tabular, instrument-like voice without costume.

### Hierarchy
- **Display** (700, 3.5rem; 2.75rem below 640px; line-height 1.05; tracking -0.035em): the name in the identity column, followed by an amber period. Once per page.
- **Headline** (400, 1.5rem; 1.25rem on mobile; snug leading): the contact statement, capped at 40ch.
- **Title** (500, 1.25rem; 1.125rem on mobile; tracking -0.01em): the role line under the name.
- **Row Title** (600, 1rem, 1.375): company/role and project names in record rows, and degree schools.
- **Body** (400, 1rem, 1.65): About prose and default text. Project descriptions are capped at 60ch.
- **Body Small** (400, 0.9375rem, 1.625): experience bullets, project descriptions, degree names, tech list.
- **Label** (600, 0.8125rem, tracking 0.12em, uppercase): section headings (`h2`) and nav labels. The 404 page's code uses Data styling at 0.875rem.
- **Data** (Fragment Mono 400, 0.75rem, 1.25rem line, tabular numerals): date ranges, always in one compact format ("May – Dec 2024", "Feb 2025 – Present").
- **Tag** (Fragment Mono 400, 0.6875rem): stack tags in pills.

### Named Rules
**The Data-Not-Costume Rule.** Fragment Mono is reserved for dates and stack tags. Never set prose, headings, buttons or nav in mono to signal "developer".

**The Single Display Rule.** Only the name gets display size and negative tracking. Sections are introduced by small uppercase labels, not by large headings.

## Layout

A two-column desktop layout inside a 1200px (`75rem`) container with horizontal padding of 24px, 48px from 640px, and 64px from 1024px. At 1024px and up the identity column takes 44% width and is sticky at full viewport height, with its content split top (name, role, about, nav) and bottom (Resume, socials); the record column takes 52% with 96px top and bottom padding and a 48px gap between columns.

Below 1024px the identity block stacks on top, the nav is hidden, and each section's label becomes a sticky bar (graphite at 84% with a medium backdrop blur) that bleeds to the viewport edges.

Rhythm: sections are separated by 96px of bottom padding (128px on desktop), with a 24–32px gap between the section label and its content. Record rows pad 24px vertically, 16px horizontally (24px from 640px), and use negative horizontal margins so the hover tint extends past the text column while the text stays aligned. Dates sit in a fixed 9.5rem left column inside rows from 640px. About pairs prose with an 11rem portrait column; the tech list is a two-column grid. Scroll targets offset by 64px (96px on desktop) so headings are not tucked under the sticky label.

### Named Rules
**The Rows-Not-Cards Rule.** Lists of work, degrees and projects are hairline-divided rows on the page ground. Do not box them in bordered or shadowed cards.

## Elevation & Depth

The system is flat. There are no box shadows anywhere. Depth is conveyed by tonal steps of warm graphite (ground, raised, high) and by 1px hairlines. The only layered effect is the mobile sticky section label, which uses a translucent graphite ground with backdrop blur so content scrolls visibly beneath it.

### Named Rules
**The Tonal Lift Rule.** A surface rises by lightening one graphite step, never by casting a shadow. Hover tints use Graphite Raised; pills use Graphite High.

## Shapes

Soft but restrained. Interactive pills (Email, Resume, icon buttons, stack tags, skip link) are fully round (999px). Record rows and the portrait frame use a 12px radius; rows show that radius only when tinted on hover. The focus ring carries a 4px radius. Lines are always 1px hairlines; the nav indicator and bullet markers are 1px horizontal strokes (bullets 10px long, nav lines 32px growing to 64px). Icons are authored SVG on a 24px grid with a 1.5px round-cap, round-join stroke in `currentColor`, rendered at 14–18px.

## Components

### Buttons
Two pill buttons, both quietly confident; only one is filled.
- **Shape:** fully round pill (999px).
- **Primary (Email Harsh):** Lamp Amber fill, Amber Ink text, 600 weight at 0.875rem, 12px × 24px padding, a leading mail icon. Appears once, in Contact.
- **Primary hover/active:** fill brightens to Lamp Amber Bright over 200ms; pressing nudges it down 1px.
- **Outline (Resume):** transparent with a 1px amber border at 55% alpha, amber text, 600 weight at 0.875rem, 10px × 20px padding, leading file icon and trailing up-right arrow. On hover it fills amber with Amber Ink text (200ms).
- **Icon button (socials):** 40px round target, Stone icon at 18px; hover tints to Graphite Raised with Bone icon.

### Chips
- **Stack tag:** Graphite High pill, Stone text in Fragment Mono 0.6875rem, 1px × 10px padding, 6px gaps. Static, never interactive.

### Record Rows (signature)
The core repeating unit for experience and projects.
- **Structure:** date (Data style) in a 9.5rem left column, then a row title link with a trailing up-right arrow glued to its last word, then bullets or a description, tags and secondary links.
- **Stretched link:** the title link's pseudo-element covers the whole row, so the full row is clickable; secondary links (Source, Live site) sit above it.
- **Hover / focus-visible:** the row tints to Graphite Raised at 12px radius, the title turns amber, and the arrow nudges 2px up and right, all over 220ms ease-out. On fine-pointer devices, sibling rows dim to 55% opacity while one is hovered. Keyboard focus draws the amber ring around the whole row.
- **Education** uses the same date-plus-content grid without links or hover, bounded by hairlines top and bottom.

### Navigation
- **Scroll-spy nav (desktop only):** each item is a 1px line (32px, Ash) followed by an uppercase Label in Ash. Hover/focus grows the line to 64px and brightens line and label to Bone; the active section (tracked with an IntersectionObserver, `aria-current`) gets the 64px line in Lamp Amber and a Bone label. Transitions run 260ms ease-out.
- **Mobile:** no nav; sticky blurred section labels orient the reader.

### Inline Links
- **Text link:** Bone text at 500 weight with a 1px underline in amber at 45% alpha, offset 0.22em. Hover turns text and underline full amber (160ms).

### Motion
One ease-out curve, `cubic-bezier(0.16, 1, 0.3, 1)`. The identity column rises in once on load (620ms, 10px translate plus fade, 50ms stagger per item). After that, only state transitions. All transitions and the entrance are removed under `prefers-reduced-motion`, and smooth scrolling falls back to instant.

## Do's and Don'ts

### Do:
- **Do** keep the ground Graphite and lift surfaces only by one tonal step (Graphite Raised for hover, Graphite High for pills).
- **Do** ration Lamp Amber to links, the active nav line, focus rings, the single filled Email button and the period after the name.
- **Do** set dates and stack tags in Fragment Mono with tabular numerals, using the one compact range format ("Jan 2023 – Aug 2024").
- **Do** present repeated items as hairline-divided rows whose whole surface is the link, with an up-right arrow glued to the title's last word.
- **Do** use the authored 24px, 1.5px-stroke icon family in `currentColor` for any new icon.
- **Do** run every transition on the one ease-out curve and remove it under reduced motion.
- **Do** keep a visible 2px amber focus ring with 3px offset on every interactive element.

### Don't:
- **Don't** return to the navy/teal palette or use cool slate, navy or pure black/white neutrals.
- **Don't** add box shadows, glows or gradients; depth is tonal.
- **Don't** wrap experience, education or projects in bordered or shadowed cards.
- **Don't** use a centred hero with a card grid.
- **Don't** set prose, headings or buttons in monospace.
- **Don't** introduce a second accent hue or use amber decoratively.
- **Don't** add a second filled amber button to a view; the Email button is the one primary action.
